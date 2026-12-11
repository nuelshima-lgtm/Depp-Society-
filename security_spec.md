# DEPP SOCIETY — Security Specification & Threat Model (Phase 0)

## 1. Data Invariants
1. Every private user-submitted record (`fanApplications`, `membershipPayments`, `bookings`, `orders`, `supportTickets`) MUST be bound to `ownerUid == request.auth.uid` on creation and cannot have its `ownerUid` or `createdAt` modified on update.
2. Public listing (`allow list`) on PII collections (`fanApplications`, `bookings`, `orders`, `membershipPayments`, `supportTickets`) is strictly restricted to documents where `resource.data.ownerUid == request.auth.uid` or verified `isAdmin()`.
3. Document creation MUST initialize server timestamps (`createdAt == request.time`, `updatedAt == request.time`) and initial workflow status (`Pending Review`, `Pending Availability & Review`, `Pending Payment`, `Open`, `Pending Verification`). Users cannot self-approve applications, bookings, or orders.
4. Applicant passport photographs (`photoId`) are stored privately on the server outside static web directories and are never stored as public URLs or base64 blobs in Firestore.
5. `siteConfig` and `campaigns` are publicly readable for storefront & calculator rendering, and writable exclusively by verified admins (`isAdmin()`).
6. All strings enforce `.size()` upper bounds, all arrays enforce `.size() <= MAX` bounds, and document IDs are validated with `isValidId()`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Identity Spoofing**: Creating a `fanApplications` document with `ownerUid` set to another user's UID -> MUST return `PERMISSION_DENIED`.
2. **Self-Approval Escalation**: Creating a `fanApplications` document with `status: "Approved"` or non-empty `managementSignature` -> MUST return `PERMISSION_DENIED`.
3. **Ghost Field Injection (Shadow Update)**: Updating an `orders` document with extra shadow field `{ isVerified: true }` -> MUST return `PERMISSION_DENIED`.
4. **Unverified Email Spoofing**: Request with `email == 'nuelshima@gmail.com'` and `email_verified == false` attempting admin write -> MUST return `PERMISSION_DENIED`.
5. **PII Blanket Read**: Non-admin user attempting `get` on another user's `fanApplications` or `bookings` document -> MUST return `PERMISSION_DENIED`.
6. **Unbounded Query Scraping**: Non-admin user running `list` on `/fanApplications` without `where('ownerUid', '==', uid)` -> MUST return `PERMISSION_DENIED`.
7. **Resource Poisoning (Oversized ID)**: Writing to `/orders/<200-char-id>` -> MUST return `PERMISSION_DENIED`.
8. **Resource Poisoning (Oversized String)**: Creating a `bookings` document with a 5,000-char `venue` field -> MUST return `PERMISSION_DENIED`.
9. **Immutable Timestamp Tampering**: Creating an `orders` document with backdated `createdAt` not equal to `request.time` -> MUST return `PERMISSION_DENIED`.
10. **Terminal State Bypass**: Non-admin user attempting to alter a `Cancelled` or `Approved` booking -> MUST return `PERMISSION_DENIED`.
11. **Unbounded Array Injection**: Creating an `orders` document with >25 items in `items` -> MUST return `PERMISSION_DENIED`.
12. **Privilege Escalation on `/admins`**: Non-admin user writing their own UID into `/admins/{uid}` -> MUST return `PERMISSION_DENIED`.
