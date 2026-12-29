CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(160) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(40),
    role VARCHAR(20) NOT NULL CHECK (role IN ('CUSTOMER','OWNER','ADMIN')),
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','SUSPENDED','PENDING')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE owner_profiles (
    user_id UUID PRIMARY KEY REFERENCES users(id),
    business_name VARCHAR(180),
    verification_status VARCHAR(24) NOT NULL DEFAULT 'UNVERIFIED'
        CHECK (verification_status IN ('UNVERIFIED','PENDING','VERIFIED','REJECTED'))
);

CREATE TABLE destinations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    parent_id UUID REFERENCES destinations(id),
    name_en VARCHAR(120) NOT NULL,
    name_km VARCHAR(120) NOT NULL,
    slug VARCHAR(140) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE resorts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID NOT NULL REFERENCES users(id),
    destination_id UUID NOT NULL REFERENCES destinations(id),
    name_en VARCHAR(180) NOT NULL,
    name_km VARCHAR(180),
    slug VARCHAR(200) NOT NULL UNIQUE,
    description_en TEXT,
    description_km TEXT,
    address_en TEXT NOT NULL,
    address_km TEXT,
    latitude NUMERIC(10,7),
    longitude NUMERIC(10,7),
    timezone VARCHAR(80) NOT NULL DEFAULT 'Asia/Phnom_Penh',
    check_in_time TIME,
    check_out_time TIME,
    status VARCHAR(24) NOT NULL DEFAULT 'DRAFT'
        CHECK (status IN ('DRAFT','PENDING_APPROVAL','APPROVED','REJECTED','SUSPENDED','ARCHIVED')),
    primary_language VARCHAR(5) NOT NULL DEFAULT 'en' CHECK (primary_language IN ('en','km')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_resorts_destination_status ON resorts(destination_id, status);
CREATE INDEX idx_resorts_owner ON resorts(owner_id);

CREATE TABLE amenities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name_en VARCHAR(100) NOT NULL,
    name_km VARCHAR(100) NOT NULL,
    category VARCHAR(60) NOT NULL,
    UNIQUE(name_en)
);

CREATE TABLE resort_amenities (
    resort_id UUID NOT NULL REFERENCES resorts(id) ON DELETE CASCADE,
    amenity_id UUID NOT NULL REFERENCES amenities(id),
    PRIMARY KEY (resort_id, amenity_id)
);

CREATE TABLE resort_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resort_id UUID NOT NULL REFERENCES resorts(id) ON DELETE CASCADE,
    object_key VARCHAR(500) NOT NULL,
    alt_en VARCHAR(240),
    alt_km VARCHAR(240),
    display_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE room_types (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resort_id UUID NOT NULL REFERENCES resorts(id),
    name_en VARCHAR(160) NOT NULL,
    name_km VARCHAR(160),
    description_en TEXT,
    description_km TEXT,
    max_guests INTEGER NOT NULL CHECK (max_guests > 0),
    total_rooms INTEGER NOT NULL CHECK (total_rooms >= 0),
    base_price NUMERIC(12,2) NOT NULL CHECK (base_price >= 0),
    currency CHAR(3) NOT NULL DEFAULT 'USD' CHECK (currency = 'USD'),
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','INACTIVE')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_room_types_resort_status ON room_types(resort_id, status);

CREATE TABLE room_inventory (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    room_type_id UUID NOT NULL REFERENCES room_types(id),
    inventory_date DATE NOT NULL,
    total_rooms INTEGER NOT NULL CHECK (total_rooms >= 0),
    available_rooms INTEGER NOT NULL CHECK (available_rooms >= 0 AND available_rooms <= total_rooms),
    price NUMERIC(12,2) NOT NULL CHECK (price >= 0),
    UNIQUE(room_type_id, inventory_date)
);
CREATE INDEX idx_room_inventory_date ON room_inventory(inventory_date, room_type_id);

CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_reference VARCHAR(24) NOT NULL UNIQUE,
    customer_id UUID NOT NULL REFERENCES users(id),
    resort_id UUID NOT NULL REFERENCES resorts(id),
    room_type_id UUID NOT NULL REFERENCES room_types(id),
    resort_name_snapshot VARCHAR(180) NOT NULL,
    room_name_snapshot VARCHAR(160) NOT NULL,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    room_quantity INTEGER NOT NULL CHECK (room_quantity > 0),
    guest_count INTEGER NOT NULL CHECK (guest_count > 0),
    price_per_night_snapshot NUMERIC(12,2) NOT NULL CHECK (price_per_night_snapshot >= 0),
    subtotal NUMERIC(12,2) NOT NULL CHECK (subtotal >= 0),
    discount_total NUMERIC(12,2) NOT NULL DEFAULT 0 CHECK (discount_total >= 0),
    total_price NUMERIC(12,2) NOT NULL CHECK (total_price >= 0),
    currency CHAR(3) NOT NULL DEFAULT 'USD' CHECK (currency = 'USD'),
    booking_status VARCHAR(20) NOT NULL DEFAULT 'CONFIRMED'
        CHECK (booking_status IN ('CONFIRMED','CHECKED_IN','COMPLETED','CANCELLED','NO_SHOW')),
    payment_status VARCHAR(24) NOT NULL DEFAULT 'UNPAID'
        CHECK (payment_status IN ('UNPAID','PAID_AT_PROPERTY','REFUNDED')),
    idempotency_key VARCHAR(100),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CHECK (check_out > check_in),
    UNIQUE(customer_id, idempotency_key)
);
CREATE INDEX idx_bookings_customer_created ON bookings(customer_id, created_at DESC);
CREATE INDEX idx_bookings_resort_dates ON bookings(resort_id, check_in, check_out);
CREATE INDEX idx_bookings_room_dates ON bookings(room_type_id, check_in, check_out);

CREATE TABLE booking_guests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
    full_name VARCHAR(160) NOT NULL,
    age INTEGER CHECK (age IS NULL OR age >= 0)
);

CREATE TABLE booking_status_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID NOT NULL REFERENCES bookings(id),
    from_status VARCHAR(20),
    to_status VARCHAR(20) NOT NULL,
    changed_by UUID REFERENCES users(id),
    note TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_booking_status_history_booking ON booking_status_history(booking_id, created_at);

CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID NOT NULL UNIQUE REFERENCES bookings(id),
    customer_id UUID NOT NULL REFERENCES users(id),
    resort_id UUID NOT NULL REFERENCES resorts(id),
    rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE refresh_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id),
    token_hash VARCHAR(255) NOT NULL UNIQUE,
    expires_at TIMESTAMPTZ NOT NULL,
    revoked_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id),
    type VARCHAR(60) NOT NULL,
    title VARCHAR(200) NOT NULL,
    body TEXT,
    is_read BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_notifications_user_unread ON notifications(user_id, is_read, created_at DESC);

CREATE TABLE media_files (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID NOT NULL REFERENCES users(id),
    object_key VARCHAR(500) NOT NULL UNIQUE,
    original_filename VARCHAR(255) NOT NULL,
    content_type VARCHAR(120) NOT NULL,
    size_bytes BIGINT NOT NULL CHECK (size_bytes > 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE resort_documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resort_id UUID NOT NULL REFERENCES resorts(id),
    uploaded_by UUID NOT NULL REFERENCES users(id),
    object_key VARCHAR(500) NOT NULL,
    document_type VARCHAR(80) NOT NULL,
    review_status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
        CHECK (review_status IN ('PENDING','APPROVED','REJECTED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    actor_id UUID REFERENCES users(id),
    action VARCHAR(100) NOT NULL,
    resource_type VARCHAR(80) NOT NULL,
    resource_id UUID,
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_audit_logs_resource ON audit_logs(resource_type, resource_id, created_at DESC);
