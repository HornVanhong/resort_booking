import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { distinctUntilChanged, map } from 'rxjs';
import { Category, ListingResort, AmenityKey } from '../../core/models/marketplace.models';
import { CopyKey } from '../../core/i18n/translations.en';
import { LocaleService } from '../../core/i18n/locale.service';
import { MockMarketplaceService } from '../../core/services/mock-marketplace.service';
import { defaults, dateError, addDays, today } from '../../core/services/search.service';
import { ResortCardComponent } from '../../shared/ui/resort-card/rb-resort-card.component';
import { CategoryRailComponent } from '../../shared/ui/category-rail/rb-category-rail.component';
import { IconComponent } from '../../shared/ui/icon.component';

type Sort = 'recommended' | 'price-asc' | 'price-desc' | 'rating';
type FilterState = { destinations: string[]; categories: Category[]; amenities: AmenityKey[]; minUsd: string; maxUsd: string; sort: Sort };
type Criteria = { destination: string; checkIn: string; checkOut: string; adults: number; children: number; rooms: number };
const emptyFilters = (): FilterState => ({ destinations: [], categories: [], amenities: [], minUsd: '', maxUsd: '', sort: 'recommended' });
const defaultCriteria = (): Criteria => ({ destination:'', ...defaults(), adults: 2, children: 0, rooms: 1 });
const amenityKeys: AmenityKey[] = ['privatePool','pool','spa','breakfast','seaView','beach','garden','kayaks','trails','snorkeling'];
const amenityCopy: Record<AmenityKey, CopyKey> = { privatePool:'amenityPrivatePool',pool:'amenityPool',spa:'amenitySpa',breakfast:'amenityBreakfast',seaView:'amenitySeaView',beach:'amenityBeach',garden:'amenityGarden',kayaks:'amenityKayaks',trails:'amenityTrails',snorkeling:'amenitySnorkeling' };

@Component({ selector:'rb-resort-list', standalone:true, imports:[CommonModule,FormsModule,RouterLink,ResortCardComponent,CategoryRailComponent,IconComponent], templateUrl:'./resort-list.component.html', styleUrl:'./resort-list.component.css' })
export class ResortListComponent {
 readonly i=inject(LocaleService); readonly t=this.i.t; readonly market=inject(MockMarketplaceService); private readonly route=inject(ActivatedRoute); private readonly router=inject(Router);
 readonly detailQueryParams=signal<Record<string,string|string[]|null>>({});
 readonly categories=this.market.categories; readonly categoryChoices=this.categories.filter(c=>c!=='all'); readonly amenityChoices=amenityKeys; readonly amenityCopy=amenityCopy;
 readonly applied=signal<FilterState>(emptyFilters()); readonly draft=signal<FilterState>(emptyFilters()); readonly criteria=signal<Criteria>(defaultCriteria()); readonly page=signal(1); readonly drawer=signal(false); readonly recovery=signal(false); readonly loading=signal(false); readonly searchError=signal(false);
 private lastCanonical=''; private timer?:ReturnType<typeof setTimeout>; private opener?:HTMLElement;
 readonly sorted=computed(()=>this.filter(this.market.managedResorts().filter((resort)=>resort.status==='APPROVED'),this.applied())); readonly pages=computed(()=>Math.max(1,Math.ceil(this.sorted().length/6))); readonly visible=computed(()=>this.sorted().slice((this.page()-1)*6,this.page()*6)); readonly numbers=computed(()=>Array.from({length:this.pages()},(_,i)=>i+1));
 readonly draftCount=computed(()=>this.filter(this.market.listingResorts,this.draft()).length); readonly activeCount=computed(()=>{const f=this.applied();return f.destinations.length+f.categories.length+f.amenities.length+Number(!!f.minUsd)+Number(!!f.maxUsd)}); readonly activeCategory=computed<Category>(()=>this.applied().categories.length===1?this.applied().categories[0]:'all');
 readonly chips=computed(()=>{const f=this.applied();return [...f.destinations.map(v=>({key:'destination',value:v,label:this.market.listingDestinations.find(d=>d.slug===v)?.name[this.i.locale()]??v})),...f.categories.map(v=>({key:'category',value:v,label:this.t(v)})),...f.amenities.map(v=>({key:'amenity',value:v,label:this.t(amenityCopy[v])})),...(f.minUsd?[{key:'minUsd',value:'',label:`${this.t('minUsd')} $${f.minUsd}`}]:[]),...(f.maxUsd?[{key:'maxUsd',value:'',label:`${this.t('maxUsd')} $${f.maxUsd}`}]:[])]});
 constructor(){this.route.queryParamMap.pipe(map(p=>p.keys.map(k=>k+'='+p.getAll(k).join(',')).join('&')),distinctUntilChanged(),takeUntilDestroyed()).subscribe(()=>this.readUrl());}
 private filter(items:readonly ListingResort[], f:FilterState):ListingResort[]{const matching=items.filter(r=>(!f.destinations.length||f.destinations.includes(r.destinationSlug))&&(!f.categories.length||f.categories.some(c=>r.categories.includes(c)))&&(!f.minUsd||r.nightlyPriceUsd>=Number(f.minUsd))&&(!f.maxUsd||r.nightlyPriceUsd<=Number(f.maxUsd))&&f.amenities.every(a=>r.amenityKeys.includes(a)));return [...matching].sort((a,b)=>{const delta=f.sort==='price-asc'?a.nightlyPriceUsd-b.nightlyPriceUsd:f.sort==='price-desc'?b.nightlyPriceUsd-a.nightlyPriceUsd:f.sort==='rating'?b.rating-a.rating:0;return delta||a.fixtureOrder-b.fixtureOrder;});}
 private readUrl(){const p=this.route.snapshot.queryParamMap, f=emptyFilters(), c=defaultCriteria();let badCore=false;
 const validDest=new Set(this.market.listingDestinations.map(d=>d.slug));f.destinations=[...new Set(p.getAll('destination').filter(x=>validDest.has(x)))];f.categories=[...new Set(p.getAll('category').filter((x):x is Category=>this.categoryChoices.some(c=>c===x)))];f.amenities=[...new Set(p.getAll('amenities').filter((x):x is AmenityKey=>amenityKeys.includes(x as AmenityKey)))];
 const bound=(x:string|null)=>x!==null&&/^\d+$/.test(x)&&Number.isSafeInteger(Number(x))?String(Number(x)):'';f.minUsd=bound(p.get('minUsd'));f.maxUsd=bound(p.get('maxUsd'));if(f.minUsd&&f.maxUsd&&+f.minUsd>+f.maxUsd){f.minUsd='';f.maxUsd='';badCore=true;}
 const sort=p.get('sort');f.sort=sort==='price-asc'||sort==='price-desc'||sort==='rating'?sort:'recommended';
 const ci=p.get('checkIn'),co=p.get('checkOut');c.destination=f.destinations[0]??'';if(ci||co){if(ci&&co&&!dateError(ci,co)){c.checkIn=ci;c.checkOut=co;}else badCore=true;}
 const integer=(key:string,min:number,max:number,def:number)=>{const raw=p.get(key);if(raw===null)return def;if(!/^\d+$/.test(raw)||Number(raw)<min||Number(raw)>max){badCore=true;return def;}return Number(raw);};c.adults=integer('adults',1,8,2);c.children=integer('children',0,6,0);c.rooms=integer('rooms',1,4,1);const guests=p.get('guests');if(guests&&!p.has('adults')){if(/^\d+$/.test(guests)&&+guests>=1&&+guests<=14){c.adults=+guests;c.children=0;}else badCore=true;}
 if(badCore)this.recovery.set(true);this.criteria.set(c);this.applied.set(f);const max=Math.max(1,Math.ceil(this.filter(this.market.listingResorts,f).length/6));const n=p.get('page');this.page.set(n&&/^\d+$/.test(n)?Math.min(max,Math.max(1,+n)):1);const normalized=this.serialize(f,this.page(),c);this.detailQueryParams.set(normalized);const current=this.route.snapshot.queryParams;if(JSON.stringify(current)!==JSON.stringify(normalized)&&this.lastCanonical!==JSON.stringify(normalized)){this.lastCanonical=JSON.stringify(normalized);void this.router.navigate([], {relativeTo:this.route,queryParams:normalized,replaceUrl:true});}else this.lastCanonical='';}
 private serialize(f:FilterState, page:number, c:Criteria):Record<string,string|string[]|null>{const q:Record<string,string|string[]|null>={};if(f.destinations.length)q['destination']=f.destinations;q['category']=f.categories.length?f.categories:null;q['amenities']=f.amenities.length?f.amenities:null;q['minUsd']=f.minUsd||null;q['maxUsd']=f.maxUsd||null;q['sort']=f.sort==='recommended'?null:f.sort;q['page']=page===1?null:String(page);if(c.destination&&!f.destinations.length)q['destination']=c.destination;q['checkIn']=c.checkIn;q['checkOut']=c.checkOut;q['adults']=String(c.adults);q['children']=String(c.children);q['guests']=String(c.adults+c.children);q['rooms']=String(c.rooms);return q;}
 private commit(f=this.applied(), page=1, c=this.criteria(), delayed=true){this.applied.set(f);this.page.set(page);if(delayed)this.showLoading();void this.router.navigate([], {relativeTo:this.route,queryParams:this.serialize(f,page,c),replaceUrl:true});}
 showLoading(){this.loading.set(true);clearTimeout(this.timer);this.timer=setTimeout(()=>this.loading.set(false),300);}
 toggle(group:'destinations'|'categories'|'amenities',value:string,on:boolean,draft=false){const state=draft?this.draft:this.applied;const old=state();const list=old[group] as string[];const next={...old,[group]:on?[...new Set([...list,value])]:list.filter(v=>v!==value)} as FilterState;state.set(next);if(!draft)this.commit(next,1);}
 updateBound(which:'minUsd'|'maxUsd',value:string,draft=false){const state=draft?this.draft:this.applied;const next={...state(),[which]:value};state.set(next);if(!draft)this.commit(next,1);}
 setSort(value:string){const sort:Sort=value==='price-asc'||value==='price-desc'||value==='rating'?value:'recommended';this.commit({...this.applied(),sort},1);}
 setPage(n:number){const page=Math.max(1,Math.min(this.pages(),n));this.commit(this.applied(),page, this.criteria(),false);}
 setCategory(category:Category){this.commit({...this.applied(),categories:category==='all'?[]:[category]},1);}
 removeChip(key:string,value:string){const f={...this.applied()};if(key==='destination')f.destinations=f.destinations.filter(v=>v!==value);if(key==='category')f.categories=f.categories.filter(v=>v!==value);if(key==='amenity')f.amenities=f.amenities.filter(v=>v!==value);if(key==='minUsd')f.minUsd='';if(key==='maxUsd')f.maxUsd='';this.commit(f,1);}
 reset(){this.recovery.set(false);this.commit(emptyFilters(),1,this.criteria());}
 resetDraft(){this.draft.set(emptyFilters());}
 openDrawer(event:Event){this.opener=event.currentTarget as HTMLElement;const f=this.applied();this.draft.set({...f,destinations:[...f.destinations],categories:[...f.categories],amenities:[...f.amenities]});document.querySelector('header')?.setAttribute('inert','');document.querySelector('footer')?.setAttribute('inert','');this.drawer.set(true);setTimeout(()=>document.querySelector<HTMLElement>('[data-filter-dialog] button')?.focus(),0);}
 applyDraft(){this.drawer.set(false);this.releaseBackground();this.commit(this.draft(),1);setTimeout(()=>this.opener?.focus(),0);}
 dismiss(){this.drawer.set(false);this.releaseBackground();setTimeout(()=>this.opener?.focus(),0);}
 private releaseBackground(){document.querySelector('header')?.removeAttribute('inert');document.querySelector('footer')?.removeAttribute('inert');}
 trap(event:KeyboardEvent){if(event.key==='Escape'){event.preventDefault();this.dismiss();return;}if(event.key!=='Tab')return;const list=Array.from(document.querySelectorAll<HTMLElement>('[data-filter-dialog] button,[data-filter-dialog] input,[data-filter-dialog] select,[data-filter-dialog] a,[data-filter-dialog] [tabindex]')).filter(e=>!e.hasAttribute('disabled')&&e.getAttribute('tabindex')!=='-1'&&e.getClientRects().length>0);const first=list[0],last=list.at(-1);if(event.shiftKey&&(document.activeElement===first||!document.querySelector('[data-filter-dialog]')?.contains(document.activeElement))){event.preventDefault();last?.focus();}else if(!event.shiftKey&&(document.activeElement===last||!document.querySelector('[data-filter-dialog]')?.contains(document.activeElement))){event.preventDefault();first?.focus();}}
 updateCriteria(key:keyof Criteria,value:string|number){const safeValue=key==='adults'&&typeof value==='number'?Math.max(1,Math.min(8,value)):key==='children'&&typeof value==='number'?Math.max(0,Math.min(6,value)):key==='rooms'&&typeof value==='number'?Math.max(1,Math.min(4,value)):value;const c={...this.criteria(),[key]:safeValue};if(key==='checkIn'&&typeof safeValue==='string'&&c.checkOut<=safeValue)c.checkOut=addDays(safeValue,1);this.criteria.set(c);this.searchError.set(!!dateError(c.checkIn,c.checkOut));}
 get criteriaError(){const c=this.criteria();return dateError(c.checkIn,c.checkOut);}
 applyCriteria(){const c=this.criteria();if(this.criteriaError){this.searchError.set(true);return;}this.searchError.set(false);const f={...this.applied(),destinations:c.destination?[c.destination]:[]};this.commit(f,1,c,false);}
 minDate(){return today();}
 state(draftMode:boolean){return draftMode?this.draft():this.applied();}
 selected(group:'destinations'|'categories'|'amenities',value:string,draftMode:boolean){return (this.state(draftMode)[group] as string[]).includes(value);}
 showStays(){return this.t('showStays').replace('{count}',String(this.draftCount()));}
}
