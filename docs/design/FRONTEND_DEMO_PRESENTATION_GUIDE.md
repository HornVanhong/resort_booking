# Frontend Demo Presentation Guide

## Start the demo

1. From the repository root, run `cd apps/web && npm run start`.
2. Open English at `http://localhost:4200/en` or Khmer at `http://localhost:4200/km`.
3. Use only fictional demo data. The prototype stores state in this browser’s Local Storage and does not contact a backend.

Direct sign-in uses password `Demo123!` for:

- Customer: `customer@resortescape.demo`
- Owner: `owner@resortescape.demo`
- Admin: `admin@resortescape.demo`

The login page and in-portal role switch include quick demo account buttons.

## Walkthrough: resort approval, discovery, booking, and cancellation

### 1. Owner creates and submits a resort

1. Choose **Resort Owner demo** or open `/en/owner/resorts/new` after owner login.
2. Enter a fictional resort name, room name, sample nightly USD price, and capacity.
3. Press **Preview changes**. The resort is saved locally as awaiting sample review.
4. Open **Resorts** in the owner navigation to check its pending status.

### 2. Admin approves and publishes the resort

1. Use the role switch to choose **Platform Admin**.
2. Open **Resort review queue** (`/en/admin/resorts/review`).
3. Approve the new sample resort. Rejection requires a short reason.
4. The approval is saved, the owner receives a local notice, and the resort is available in public discovery.

### 3. Owner adds or updates rooms and quantity

1. Switch to **Resort Owner**.
2. Open **Rooms** (`/en/owner/rooms`) and select the resort.
3. Select an existing room type or choose **Add room type**.
4. Edit its sample name, nightly price, guest capacity, and room quantity, then save.
5. A content change to an already approved resort returns it to pending review; approve it again as Admin before showing it publicly.

### 4. Customer discovers a resort and makes a simulated booking

1. Switch to **Customer** and open `/en/resorts`.
2. Search or filter the sample catalog. New resorts may be on a later page.
3. Open the resort, choose a room and quantity, and continue to the booking preview.
4. Enter fictional guest details, review the illustrative USD total, acknowledge the prototype notice, and simulate confirmation.
5. A sample booking reference is created. No room is held with a real supplier and no payment is collected.

### 5. Confirm shared role visibility

1. Open Customer **Bookings** (`/en/account/bookings`) and find the reference.
2. Switch to Owner and open `/en/owner/bookings`; the relevant demo-owned resort booking is listed as confirmed.
3. Switch to Admin and open `/en/admin/bookings`; the same booking record is listed.
4. Dashboard counts and illustrative totals derive from the same local booking records.

### 6. Cancel and verify local inventory release

1. Switch back to Customer and open the created booking.
2. Choose **Cancel sample booking** and accept the confirmation.
3. The booking shows cancelled across the shared views, and its local room reservation is released once.

## Persistence and repeatable presentation

- Refresh after a login, room edit, booking, or approval. Saved changes should remain in this browser.
- The current demo role is restored from Local Storage after refresh.
- Use the language switcher to move between English and Khmer; the URL locale changes while the saved demo state remains.
- Use **Reset demo data** from a portal role switch control and confirm. The app clears saved changes and reseeds the initial fictional records after reload.
- Use a separate browser profile for an isolated presentation. Local Storage is not shared across browser profiles or devices.

## Demonstration boundaries

The login, role switch, route gate, approval, booking, cancellation, pricing, and inventory actions are local prototype simulations. They are not authentication, authorization, reservations, availability guarantees, or payment processing. All prices, reviews/ratings, property content, users, and booking details are sample data.
