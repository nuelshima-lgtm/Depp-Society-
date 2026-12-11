/**
 * Firestore Security Rules Adversarial Verification Suite ("Dirty Dozen")
 * Designed for verification against @firebase/rules-unit-testing when emulator is present.
 */

export interface DirtyDozenCase {
  id: string;
  name: string;
  collection: string;
  expected: 'PERMISSION_DENIED';
  description: string;
}

export const dirtyDozenCases: DirtyDozenCase[] = [
  {
    id: 'DD-01',
    name: 'Identity Spoofing on FanApplication Create',
    collection: 'fanApplications',
    expected: 'PERMISSION_DENIED',
    description: 'Verified user A sends ownerUid = user B -> blocked by incoming().ownerUid == request.auth.uid',
  },
  {
    id: 'DD-02',
    name: 'Self-Approval Escalation on FanApplication',
    collection: 'fanApplications',
    expected: 'PERMISSION_DENIED',
    description: 'Applicant sends status = Approved or non-empty managementSignature -> blocked on create',
  },
  {
    id: 'DD-03',
    name: 'Shadow Ghost Field Injection on Order Update',
    collection: 'orders',
    expected: 'PERMISSION_DENIED',
    description: 'User appends extra field isVerified: true -> blocked by keys().hasOnly() & affectedKeys().hasOnly()',
  },
  {
    id: 'DD-04',
    name: 'Unverified Email Spoofing on SiteConfig',
    collection: 'siteConfig',
    expected: 'PERMISSION_DENIED',
    description: 'Token with admin email but email_verified = false -> blocked by isVerifiedSignedIn()',
  },
  {
    id: 'DD-05',
    name: 'PII Blanket Get on Another User Application',
    collection: 'fanApplications',
    expected: 'PERMISSION_DENIED',
    description: 'Non-admin User B reads User A application doc -> blocked by isOwner() || isAdmin()',
  },
  {
    id: 'DD-06',
    name: 'Unscoped Collection Query Scraping',
    collection: 'bookings',
    expected: 'PERMISSION_DENIED',
    description: 'Non-admin user lists /bookings without ownerUid filter -> blocked by resource.data.ownerUid == request.auth.uid',
  },
  {
    id: 'DD-07',
    name: 'Resource Poisoning via Oversized Document ID',
    collection: 'orders',
    expected: 'PERMISSION_DENIED',
    description: 'Doc ID exceeding 128 chars or invalid chars -> blocked by isValidId()',
  },
  {
    id: 'DD-08',
    name: 'Resource Poisoning via Oversized String Field',
    collection: 'bookings',
    expected: 'PERMISSION_DENIED',
    description: 'Venue string > 200 chars -> blocked by isStr(data.venue, 1, 200)',
  },
  {
    id: 'DD-09',
    name: 'Immutable CreatedAt Tampering',
    collection: 'orders',
    expected: 'PERMISSION_DENIED',
    description: 'Client supplies backdated createdAt != request.time -> blocked on create and update',
  },
  {
    id: 'DD-10',
    name: 'Terminal State Bypass on Cancelled Booking',
    collection: 'bookings',
    expected: 'PERMISSION_DENIED',
    description: 'Non-admin tries to mutate booking after Cancelled/Approved -> blocked by existing().status gate',
  },
  {
    id: 'DD-11',
    name: 'Unbounded Array Injection in Order Items',
    collection: 'orders',
    expected: 'PERMISSION_DENIED',
    description: 'Order items array > 25 entries -> blocked by data.items.size() <= 25',
  },
  {
    id: 'DD-12',
    name: 'Self-Promotion to Admins Collection',
    collection: 'admins',
    expected: 'PERMISSION_DENIED',
    description: 'Regular user writes /admins/{uid} -> blocked by isAdmin()',
  },
];
