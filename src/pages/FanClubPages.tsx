import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  addDoc,
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Upload,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

export function FanClubPage() {
  const { siteConfig } = useApp();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 space-y-14">
      <header className="border-b border-white/10 pb-8 space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Community Charter</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
          Depp Society Fan Club
        </h1>
        <p className="max-w-3xl text-base text-[#D6CEC2] leading-relaxed">
          The fan club is a special community for genuine supporters. Members enjoy special perks and exclusive access, governed by clear written terms, verified authorizations, and transparent renewal disclosures.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to="/fan-registration"
            className="inline-flex items-center gap-2 bg-[#C6A45C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] hover:bg-[#D5B777]"
          >
            <span>Apply for Fan Club Membership</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/membership"
            className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5EFE6] hover:border-[#C6A45C]"
          >
            <span>Review Fees, Renewal &amp; Cancellation</span>
          </Link>
        </div>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 border border-white/10 bg-[#121216] p-8 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Authorized Benefits</p>
            <h2 className="font-serif text-3xl text-[#F5EFE6] mt-1">
              Stated Membership Privileges
            </h2>
          </div>
          <ul className="space-y-3 text-sm text-[#DFD7CA]">
            {siteConfig.exclusiveBenefits.map((benefit, idx) => (
              <li key={idx} className="flex items-start gap-3 border-b border-white/5 pb-3">
                <span className="font-mono text-xs text-[#C6A45C] mt-0.5">0{idx + 1}.</span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-[#9C9488]">
            Notice: All benefits remain subject to verified management authorization and availability. Depp Society does not promise personal celebrity meetings or guaranteed access without formal confirmation.
          </p>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="border border-[#C6A45C]/30 bg-[#121216] p-7 space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Application Fee</p>
            <p className="font-mono text-4xl font-semibold text-[#F5EFE6] tabular-nums">
              ${siteConfig.membershipFee.toLocaleString('en-US')}
            </p>
            <p className="text-sm text-[#C8C0B4]">
              Your membership renews automatically each month unless you cancel it. Management confirms and discloses the exact recurring monthly amount before activating recurring charges.
            </p>
            <Link
              to="/fan-registration"
              className="block text-center bg-[#C6A45C] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] hover:bg-[#D5B777]"
            >
              Start Online Application
            </Link>
          </div>

          <div className="border border-white/10 bg-[#121216] p-7 space-y-3">
            <h3 className="font-serif text-2xl text-[#F5EFE6]">Monthly Charity Pledge</h3>
            <p className="text-sm text-[#C8C0B4]">
              VIP members are expected to contribute a monthly charity pledge above the required $3,750 membership fee. All charity arrangements and verified recipients are disclosed prior to collection.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

interface ApplicationRecord {
  id: string;
  referenceCode: string;
  firstName: string;
  lastName: string;
  status: string;
  renewalStatus: string;
  membershipFee: number;
  monthlyCharityPledge: number;
  recurringAmount: number;
  nextRenewalDate: string;
  applicantSignedAt: string;
  managementSignature: string;
  managementSignedAt: string;
  photoId: string;
}

interface PaymentRecord {
  id: string;
  referenceCode: string;
  amount: number;
  charityAmount: number;
  paymentType: string;
  paymentMethod: string;
  status: string;
  billingPeriod: string;
}

export function MembershipPage() {
  const { user, loginWithGoogle, siteConfig } = useApp();
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    let active = true;
    async function loadMemberRecords() {
      setLoading(true);
      try {
        const appQ = query(
          collection(db, 'fanApplications'),
          where('ownerUid', '==', user!.uid),
          limit(10)
        );
        const appSnap = await getDocs(appQ);
        if (active) {
          setApplications(
            appSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ApplicationRecord, 'id'>) }))
          );
        }

        const payQ = query(
          collection(db, 'membershipPayments'),
          where('ownerUid', '==', user!.uid),
          limit(25)
        );
        const paySnap = await getDocs(payQ);
        if (active) {
          setPayments(
            paySnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PaymentRecord, 'id'>) }))
          );
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadMemberRecords();
    return () => {
      active = false;
    };
  }, [user]);

  const handleCancelMembership = async (appId: string) => {
    try {
      await updateDoc(doc(db, 'fanApplications', appId), {
        status: 'Cancelled',
        renewalStatus: 'Cancelled',
        updatedAt: serverTimestamp(),
      });
      setApplications((prev) =>
        prev.map((a) =>
          a.id === appId ? { ...a, status: 'Cancelled', renewalStatus: 'Cancelled' } : a
        )
      );
      setStatusMessage(
        'Your cancellation request has been recorded. Automatic monthly renewal is now cancelled.'
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `fanApplications/${appId}`);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      <header className="border-b border-white/10 pb-8 space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Membership Governance</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
          Membership, Renewals &amp; Cancellation
        </h1>
        <p className="max-w-3xl text-sm text-[#C8C0B4]">
          Complete fee disclosures, automatic monthly renewal controls, charity pledge tracking, and cancellation terms.
        </p>
      </header>

      {/* Fee & Disclosure Overview */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border border-[#C6A45C]/30 bg-[#121216] p-6 space-y-2">
          <p className="text-xs uppercase tracking-widest text-[#C6A45C]">Initial Membership Fee</p>
          <p className="font-mono text-3xl text-[#F5EFE6] tabular-nums">
            ${siteConfig.membershipFee.toLocaleString('en-US')}
          </p>
          <p className="text-xs text-[#9C9488]">Exact fee specified on the official application document.</p>
        </div>
        <div className="border border-white/10 bg-[#121216] p-6 space-y-2">
          <p className="text-xs uppercase tracking-widest text-[#C6A45C]">Monthly Renewal Charge</p>
          <p className="font-mono text-2xl text-[#F5EFE6] tabular-nums">
            {siteConfig.recurringDisclosed
              ? `$${siteConfig.recurringMonthlyAmount.toLocaleString('en-US')} / month`
              : 'Pending Management Disclosure'}
          </p>
          <p className="text-xs text-[#9C9488]">
            Your membership renews automatically each month unless you cancel it. Recurring payments require prior disclosure &amp; explicit member consent.
          </p>
        </div>
        <div className="border border-white/10 bg-[#121216] p-6 space-y-2">
          <p className="text-xs uppercase tracking-widest text-[#C6A45C]">Monthly Charity Pledge</p>
          <p className="text-sm font-medium text-[#F5EFE6]">
            {siteConfig.charityVerified
              ? siteConfig.verifiedCharityRecipient
              : 'Verified Recipient Disclosed Prior to Collection'}
          </p>
          <p className="text-xs text-[#9C9488]">
            Separate from the $3,750 membership fee. Members specify their monthly pledge amount on registration.
          </p>
        </div>
      </section>

      {/* Member Renewal Portal */}
      <section className="border border-white/10 bg-[#121216] p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2 className="font-serif text-2xl text-[#F5EFE6]">Your Membership &amp; Renewal Status</h2>
            <p className="text-xs text-[#9C9488]">
              Manage active renewals, review payment history, or cancel recurring renewal at any time.
            </p>
          </div>
          {!user && (
            <button
              type="button"
              onClick={() => void loginWithGoogle()}
              className="bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D] hover:bg-[#D5B777]"
            >
              Sign in with Google to Manage
            </button>
          )}
        </div>

        {statusMessage && (
          <div className="border border-[#C6A45C]/40 bg-[#0B0B0D] p-4 text-sm text-[#F5EFE6]">
            {statusMessage}
          </div>
        )}

        {user && loading && <p className="text-sm text-[#9C9488]">Loading membership records...</p>}

        {user && !loading && applications.length === 0 && (
          <div className="space-y-3 py-4">
            <p className="text-sm text-[#C8C0B4]">No Fan Club application is linked to your account yet.</p>
            <Link
              to="/fan-registration"
              className="inline-flex items-center gap-2 bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
            >
              <span>Complete Fan Registration</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}

        {applications.map((app) => (
          <div key={app.id} className="border border-white/10 bg-[#0B0B0D] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[#C6A45C]">{app.referenceCode}</p>
                <h3 className="font-serif text-2xl text-[#F5EFE6]">
                  {app.firstName} {app.lastName}
                </h3>
              </div>
              <div className="flex flex-wrap gap-4 text-xs">
                <div>
                  <span className="text-[#8D857A] block">Application Status</span>
                  <span className="text-[#F5EFE6] font-medium">{app.status}</span>
                </div>
                <div>
                  <span className="text-[#8D857A] block">Renewal Status</span>
                  <span className="text-[#C6A45C] font-medium">{app.renewalStatus}</span>
                </div>
                <div>
                  <span className="text-[#8D857A] block">Next Renewal Date</span>
                  <span className="font-mono text-[#F5EFE6]">{app.nextRenewalDate}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 pt-3 text-xs">
              <div>
                <span className="text-[#8D857A] block">Initial Fee</span>
                <span className="font-mono text-sm text-[#F5EFE6] tabular-nums">
                  ${app.membershipFee.toLocaleString('en-US')}
                </span>
              </div>
              <div>
                <span className="text-[#8D857A] block">Monthly Charity Pledge</span>
                <span className="font-mono text-sm text-[#F5EFE6] tabular-nums">
                  ${app.monthlyCharityPledge.toLocaleString('en-US')} / month
                </span>
              </div>
              <div>
                <span className="text-[#8D857A] block">Management Sign-Off</span>
                <span className="text-[#F5EFE6]">
                  {app.managementSignature ? `${app.managementSignature} (${app.managementSignedAt})` : 'Pending Review'}
                </span>
              </div>
            </div>

            {app.status !== 'Cancelled' && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => void handleCancelMembership(app.id)}
                  className="border border-[#E57373]/50 px-4 py-2 text-xs uppercase tracking-wider text-[#E57373] hover:bg-[#E57373]/10"
                >
                  Cancel Membership &amp; Stop Renewal
                </button>
              </div>
            )}
          </div>
        ))}

        {payments.length > 0 && (
          <div className="space-y-3 pt-4">
            <h3 className="font-serif text-xl text-[#F5EFE6]">Payment &amp; Charity Ledger</h3>
            <div className="overflow-x-auto border border-white/10">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#0B0B0D] text-[#9C9488] uppercase">
                  <tr>
                    <th className="p-3">Reference</th>
                    <th className="p-3">Type</th>
                    <th className="p-3">Period</th>
                    <th className="p-3">Fee</th>
                    <th className="p-3">Charity</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {payments.map((p) => (
                    <tr key={p.id}>
                      <td className="p-3 font-mono text-[#C6A45C]">{p.referenceCode}</td>
                      <td className="p-3">{p.paymentType}</td>
                      <td className="p-3">{p.billingPeriod}</td>
                      <td className="p-3 font-mono tabular-nums">${p.amount.toLocaleString('en-US')}</td>
                      <td className="p-3 font-mono tabular-nums">${p.charityAmount.toLocaleString('en-US')}</td>
                      <td className="p-3">{p.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* Dedicated Cancellation Policy & 5 Application Terms */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="border border-white/10 bg-[#121216] p-8 space-y-4">
          <h2 className="font-serif text-3xl text-[#F5EFE6]">Cancellation Policy</h2>
          <div className="space-y-3 text-sm text-[#C8C0B4]">
            <p>
              <strong className="text-[#F5EFE6]">How to Cancel:</strong> Members may cancel directly inside the Membership portal above or by submitting a request through <Link to="/support" className="text-[#C6A45C] underline">Customer Support</Link> citing their application reference.
            </p>
            <p>
              <strong className="text-[#F5EFE6]">Effective Timing:</strong> Cancellation takes effect immediately for all upcoming billing cycles, preventing any further automatic monthly charges.
            </p>
            <p>
              <strong className="text-[#F5EFE6]">Benefits &amp; Refunds:</strong> Access to active membership privileges continues through the end of any paid current billing period. Refund requests for unactivated or rejected applications are processed via Customer Support under the Refund Policy.
            </p>
          </div>
        </div>

        <div className="border border-white/10 bg-[#121216] p-8 space-y-4">
          <h2 className="font-serif text-3xl text-[#F5EFE6]">Official Terms &amp; Conditions</h2>
          <ol className="space-y-3 text-sm text-[#D6CEC2]">
            {siteConfig.membershipTerms.map((term, idx) => (
              <li key={idx} className="border-b border-white/5 pb-2.5">
                <span className="font-mono text-xs text-[#C6A45C] mr-2">0{idx + 1}.</span>
                {term}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

export function FanRegistrationPage() {
  const { user, loginWithGoogle, getIdToken, siteConfig } = useApp();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [sex, setSex] = useState<'Male' | 'Female' | 'Prefer Not to Say'>('Prefer Not to Say');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [homeAddress, setHomeAddress] = useState('');
  const [city, setCity] = useState('');
  const [provinceState, setProvinceState] = useState('');
  const [country, setCountry] = useState('United States');
  const [contactNumber, setContactNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [purposeForJoining, setPurposeForJoining] = useState('');

  // 2x2 Applicant Photograph (private storage)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);

  // Charity pledge & billing consent
  const [monthlyCharityPledge, setMonthlyCharityPledge] = useState<string>('100');
  const [recurringConsent, setRecurringConsent] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  // Electronic signature
  const [applicantSignature, setApplicantSignature] = useState('');
  const [reviewStep, setReviewStep] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<{
    referenceCode: string;
    submittedAt: string;
    status: string;
  } | null>(null);

  useEffect(() => {
    if (user?.email && !emailAddress) {
      setEmailAddress(user.email);
    }
  }, [user, emailAddress]);

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setPhotoError('Please select a JPEG or PNG passport-style photograph.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setPhotoError('Photograph must be 2 MB or smaller.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (result) {
        setPhotoPreview(result);
        setPhotoDataUrl(result);
      }
    };
    reader.readAsDataURL(file);
  };

  const validateForm = (): string | null => {
    if (!firstName.trim() || !lastName.trim()) return 'First and Last Name are required.';
    if (!dateOfBirth) return 'Date of Birth is required.';
    if (!homeAddress.trim() || !city.trim() || !provinceState.trim() || !country.trim()) {
      return 'Complete Home Address, City, Province/State, and Country are required.';
    }
    if (!contactNumber.trim() || !emailAddress.includes('@')) {
      return 'Valid Contact Number and Email Address are required.';
    }
    if (purposeForJoining.trim().length < 5) {
      return 'Please describe your purpose for joining the Fan Club.';
    }
    if (!photoDataUrl) {
      return 'Please upload your 2x2 passport-style photograph (JPEG or PNG).';
    }
    const pledgeNum = Number(monthlyCharityPledge);
    if (!Number.isFinite(pledgeNum) || pledgeNum < 0) {
      return 'Please enter a valid Monthly Charity Pledge amount ($0 or greater).';
    }
    if (!recurringConsent) {
      return 'Please review and provide explicit consent for the monthly renewal disclosure.';
    }
    if (!termsAccepted) {
      return 'You must review and accept all five Membership Terms and Conditions.';
    }
    if (applicantSignature.trim().length < 2) {
      return 'Please enter your electronic Applicant Signature.';
    }
    return null;
  };

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const err = validateForm();
    if (err) {
      setSubmitError(err);
      return;
    }
    setReviewStep(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinalSubmit = async () => {
    setSubmitError(null);
    if (!user || !user.emailVerified) {
      setSubmitError('Please sign in with a verified Google account to submit securely.');
      return;
    }
    const err = validateForm();
    if (err || !photoDataUrl) {
      setSubmitError(err || 'Missing photograph.');
      return;
    }

    setSubmitting(true);
    try {
      const idToken = await getIdToken();
      if (!idToken) throw new Error('Authentication session expired. Please sign in again.');

      // 1. Upload private 2x2 photo to protected backend endpoint (never public)
      const uploadRes = await fetch('/api/uploads/passport-photo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({ dataUrl: photoDataUrl, fileName: 'passport.jpg' }),
      });
      const uploadJson = await uploadRes.json();
      if (!uploadRes.ok || !uploadJson.photoId) {
        throw new Error(uploadJson.error || 'Private photograph upload failed.');
      }

      const nowIso = new Date().toISOString();
      const nextMonth = new Date();
      nextMonth.setMonth(nextMonth.getMonth() + 1);
      const nextRenewalDate = nextMonth.toISOString().slice(0, 10);
      const referenceCode = `DS-APP-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      const pledgeAmount = Number(monthlyCharityPledge) || 0;

      // 2. Store private application in Firestore
      const appDocRef = await addDoc(collection(db, 'fanApplications'), {
        ownerUid: user.uid,
        referenceCode,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        sex,
        dateOfBirth,
        homeAddress: homeAddress.trim(),
        city: city.trim(),
        provinceState: provinceState.trim(),
        country: country.trim(),
        contactNumber: contactNumber.trim(),
        emailAddress: emailAddress.trim(),
        purposeForJoining: purposeForJoining.trim(),
        photoId: uploadJson.photoId,
        membershipFee: 3750,
        recurringAmount: siteConfig.recurringDisclosed ? siteConfig.recurringMonthlyAmount : 0,
        recurringFrequency: siteConfig.renewalFrequency,
        recurringConsent,
        monthlyCharityPledge: pledgeAmount,
        charityRecipient: siteConfig.verifiedCharityRecipient,
        applicantSignature: applicantSignature.trim(),
        applicantSignedAt: nowIso,
        managementSignature: '',
        managementSignedAt: '',
        termsAccepted: true,
        status: 'Pending Review',
        renewalStatus: siteConfig.recurringDisclosed ? 'Active' : 'Pending Disclosure',
        nextRenewalDate,
        managementNotes: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      // 3. Record initial pending fee + charity pledge ledger entry
      await addDoc(collection(db, 'membershipPayments'), {
        ownerUid: user.uid,
        applicationId: appDocRef.id,
        referenceCode: `PAY-${referenceCode}`,
        amount: 3750,
        charityAmount: pledgeAmount,
        paymentType: 'Initial Membership',
        paymentMethod: 'Pending Manual Settlement',
        status: 'Pending Verification',
        billingPeriod: nowIso.slice(0, 7),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setSubmittedRef({
        referenceCode,
        submittedAt: nowIso,
        status: 'Pending Review',
      });
    } catch (error) {
      if (error instanceof Error && error.message.includes('Missing or insufficient permissions')) {
        handleFirestoreError(error, OperationType.CREATE, 'fanApplications');
      }
      setSubmitError(error instanceof Error ? error.message : 'Unable to submit application.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="border border-[#C6A45C]/40 bg-[#121216] p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 text-[#C6A45C]">
            <CheckCircle2 className="h-7 w-7" />
            <p className="text-xs uppercase tracking-[0.2em]">Application Recorded</p>
          </div>
          <h1 className="font-serif text-4xl font-semibold text-[#F5EFE6]">
            Fan Club Application Received
          </h1>
          <p className="text-sm text-[#D6CEC2]">
            Your private application, electronic signature, and 2x2 applicant photograph have been securely stored for management review. Applicant records and photographs are never published publicly.
          </p>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-white/10 py-5 text-xs">
            <div>
              <dt className="text-[#8D857A] uppercase">Application Reference</dt>
              <dd className="font-mono text-base text-[#C6A45C] mt-1">{submittedRef.referenceCode}</dd>
            </div>
            <div>
              <dt className="text-[#8D857A] uppercase">Submission Date</dt>
              <dd className="font-mono text-sm text-[#F5EFE6] mt-1">
                {submittedRef.submittedAt.slice(0, 10)}
              </dd>
            </div>
            <div>
              <dt className="text-[#8D857A] uppercase">Membership Status</dt>
              <dd className="text-sm font-medium text-[#F5EFE6] mt-1">{submittedRef.status}</dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/membership"
              className="bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
            >
              View Membership &amp; Renewals
            </Link>
            <Link
              to="/"
              className="border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5EFE6]"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <header className="border-b border-white/10 pb-8 space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">
          Official Fan Club Application Document
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
          Fan Registration &amp; VIP Application
        </h1>
        <p className="text-sm text-[#C8C0B4] max-w-3xl">
          The fan club is a special community for genuine supporters. Complete all required fields, attach your private 2x2 passport-style photograph, specify your monthly charity pledge, review all five membership conditions, and sign electronically.
        </p>
      </header>

      {!user && (
        <div className="border border-[#C6A45C]/40 bg-[#121216] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Lock className="h-5 w-5 text-[#C6A45C] shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-[#F5EFE6]">Private Member Sign-In Required to Submit</p>
              <p className="text-xs text-[#9C9488]">
                Sign in with Google so your private passport photo and application remain strictly accessible only to you and authorized management.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void loginWithGoogle()}
            className="bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D] whitespace-nowrap"
          >
            Sign in with Google
          </button>
        </div>
      )}

      {submitError && (
        <div role="alert" className="border border-[#E57373]/50 bg-[#241215] p-4 flex items-center gap-3 text-sm text-[#F5EFE6]">
          <AlertCircle className="h-5 w-5 text-[#E57373] shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      {reviewStep ? (
        <div className="border border-[#C6A45C]/40 bg-[#121216] p-8 space-y-6">
          <div className="border-b border-white/10 pb-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Step 2 of 2</p>
            <h2 className="font-serif text-3xl text-[#F5EFE6]">Review Your Application</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="md:col-span-2 space-y-3">
              <p><span className="text-[#8D857A]">Applicant:</span> {firstName} {lastName} ({sex})</p>
              <p><span className="text-[#8D857A]">Date of Birth:</span> {dateOfBirth}</p>
              <p><span className="text-[#8D857A]">Address:</span> {homeAddress}, {city}, {provinceState}, {country}</p>
              <p><span className="text-[#8D857A]">Contact:</span> {contactNumber} · {emailAddress}</p>
              <p><span className="text-[#8D857A]">Purpose:</span> {purposeForJoining}</p>
              <p><span className="text-[#8D857A]">Membership Fee:</span> <strong className="font-mono text-[#C6A45C]">$3,750 USD</strong></p>
              <p><span className="text-[#8D857A]">Monthly Charity Pledge:</span> <strong className="font-mono text-[#F5EFE6]">${Number(monthlyCharityPledge).toLocaleString('en-US')} / month</strong></p>
              <p><span className="text-[#8D857A]">Applicant Signature:</span> {applicantSignature}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-[#9C9488] mb-2">2×2 Private Photo</p>
              {photoPreview && (
                <img
                  src={photoPreview}
                  alt="Applicant 2x2 preview"
                  className="w-40 h-40 object-cover border border-[#C6A45C]/40"
                />
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleFinalSubmit()}
              className="bg-[#C6A45C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] disabled:opacity-50"
            >
              {submitting ? 'Submitting Securely...' : 'Submit Application'}
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => setReviewStep(false)}
              className="border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5EFE6]"
            >
              Edit Details
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleReview} className="space-y-8">
          {/* Section A & B: Applicant Information + 2x2 Photo */}
          <section className="border border-white/10 bg-[#121216] p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-2xl text-[#F5EFE6] border-b border-white/10 pb-3">
              A. Applicant Information &amp; 2×2 Passport Photograph
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">First Name *</label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#C6A45C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Last Name *</label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#C6A45C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Sex *</label>
                  <select
                    value={sex}
                    onChange={(e) => setSex(e.target.value as 'Male' | 'Female' | 'Prefer Not to Say')}
                    className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#C6A45C] focus:outline-none"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Prefer Not to Say">Prefer Not to Say</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Date of Birth *</label>
                  <input
                    type="date"
                    required
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#C6A45C] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Home Address *</label>
                  <input
                    type="text"
                    required
                    value={homeAddress}
                    onChange={(e) => setHomeAddress(e.target.value)}
                    className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#C6A45C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#C6A45C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Province or State *</label>
                  <input
                    type="text"
                    required
                    value={provinceState}
                    onChange={(e) => setProvinceState(e.target.value)}
                    className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#C6A45C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Country *</label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#C6A45C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Contact Number *</label>
                  <input
                    type="tel"
                    required
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#C6A45C] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={emailAddress}
                    onChange={(e) => setEmailAddress(e.target.value)}
                    className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#C6A45C] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">
                    Purpose for Joining the Fan Club *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={purposeForJoining}
                    onChange={(e) => setPurposeForJoining(e.target.value)}
                    className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#C6A45C] focus:outline-none"
                  />
                </div>
              </div>

              {/* 2x2 Photograph Box */}
              <div className="lg:col-span-4 space-y-3">
                <p className="text-xs uppercase tracking-wider text-[#C6A45C]">
                  2×2 Applicant Photograph *
                </p>
                <div className="aspect-square w-full max-w-[240px] border border-dashed border-[#C6A45C]/50 bg-[#0B0B0D] flex flex-col items-center justify-center overflow-hidden p-3 text-center">
                  {photoPreview ? (
                    <img
                      src={photoPreview}
                      alt="2x2 Passport Preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="space-y-2 text-xs text-[#9C9488]">
                      <Upload className="h-6 w-6 mx-auto text-[#C6A45C]" />
                      <p>2×2 Passport-Style Photo</p>
                      <p>JPEG or PNG · Max 2 MB</p>
                    </div>
                  )}
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 border border-[#C6A45C]/50 px-4 py-2 text-xs uppercase tracking-wider text-[#C6A45C] hover:bg-[#C6A45C]/10">
                  <span>{photoPreview ? 'Replace Photograph' : 'Upload Photograph'}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={handlePhotoSelect}
                    className="sr-only"
                  />
                </label>
                {photoError && <p className="text-xs text-[#E57373]">{photoError}</p>}
                <p className="text-xs text-[#8D857A]">
                  Stored privately on protected servers for authorized administrator verification only. Never displayed publicly.
                </p>
              </div>
            </div>
          </section>

          {/* Section D, E, H: Membership Fee ($3,750), Renewal Disclosure & Charity Pledge */}
          <section className="border border-white/10 bg-[#121216] p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-2xl text-[#F5EFE6] border-b border-white/10 pb-3">
              B. Membership Fee, Renewal Terms &amp; Monthly Charity Pledge
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-[#C6A45C]/30 bg-[#0B0B0D] p-5 space-y-3">
                <p className="text-xs uppercase tracking-widest text-[#C6A45C]">
                  MEMBERSHIP FEE
                </p>
                <p className="font-mono text-3xl font-semibold text-[#F5EFE6] tabular-nums">
                  $3,750
                </p>
                <p className="text-xs text-[#C8C0B4]">
                  Your membership renews automatically each month unless you cancel it. Recurring charge disclosure:{' '}
                  {siteConfig.recurringDisclosed
                    ? `$${siteConfig.recurringMonthlyAmount} ${siteConfig.renewalFrequency}`
                    : 'Management will confirm and disclose the exact recurring monthly amount before activating recurring billing.'}
                </p>
              </div>

              <div className="border border-white/10 bg-[#0B0B0D] p-5 space-y-3">
                <label className="block text-xs uppercase tracking-widest text-[#C6A45C]">
                  MY MONTHLY CHARITY PLEDGE AMOUNT ($) *
                </label>
                <input
                  type="number"
                  min={0}
                  step="1"
                  required
                  value={monthlyCharityPledge}
                  onChange={(e) => setMonthlyCharityPledge(e.target.value)}
                  className="w-full border border-white/20 bg-[#121216] px-3.5 py-2.5 font-mono text-lg text-[#F5EFE6] tabular-nums focus:border-[#C6A45C] focus:outline-none"
                />
                <p className="text-xs text-[#9C9488]">
                  Additional monthly amount pledged above the $3,750 membership fee. Charity recipient ({siteConfig.verifiedCharityRecipient}) and destination are verified before donations are collected.
                </p>
              </div>
            </div>

            <label className="flex items-start gap-3 cursor-pointer text-sm text-[#DFD7CA]">
              <input
                type="checkbox"
                checked={recurringConsent}
                onChange={(e) => setRecurringConsent(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#C6A45C]"
              />
              <span>
                I understand that membership renews automatically each month unless cancelled, and I consent to monthly renewal only after management confirms and discloses the exact recurring charge and verified charity destination.
              </span>
            </label>
          </section>

          {/* Section K & I: 5 Terms + Applicant & Management Signatures */}
          <section className="border border-white/10 bg-[#121216] p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-2xl text-[#F5EFE6] border-b border-white/10 pb-3">
              C. Terms, Conditions &amp; Electronic Signatures
            </h2>

            <ol className="space-y-2.5 text-sm text-[#D6CEC2] bg-[#0B0B0D] border border-white/10 p-5">
              {siteConfig.membershipTerms.map((t, i) => (
                <li key={i}>
                  <span className="font-mono text-xs text-[#C6A45C] mr-2">0{i + 1}.</span>
                  {t}
                </li>
              ))}
            </ol>

            <label className="flex items-start gap-3 cursor-pointer text-sm text-[#DFD7CA]">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#C6A45C]"
              />
              <span>I have read, understood, and accept all five Membership Terms and Conditions above.</span>
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="border border-white/15 bg-[#0B0B0D] p-5 space-y-3">
                <p className="text-xs uppercase tracking-widest text-[#C6A45C]">APPLICANT SIGNATURE</p>
                <input
                  type="text"
                  required
                  placeholder="Type your full legal name as signature"
                  value={applicantSignature}
                  onChange={(e) => setApplicantSignature(e.target.value)}
                  className="w-full border border-white/15 bg-[#121216] px-3.5 py-2.5 font-serif italic text-lg text-[#F5EFE6] focus:border-[#C6A45C] focus:outline-none"
                />
                <p className="text-xs text-[#8D857A] font-mono">
                  Date: {new Date().toISOString().slice(0, 10)} (Timestamp recorded on submission)
                </p>
              </div>

              <div className="border border-white/10 bg-[#0B0B0D] p-5 space-y-3">
                <p className="text-xs uppercase tracking-widest text-[#9C9488]">MANAGEMENT SIGNATURE</p>
                <div className="flex items-center gap-2 text-sm text-[#8D857A] py-2">
                  <UserCheck className="h-4 w-4 text-[#C6A45C]" />
                  <span>Reserved for Authorized Management Review &amp; Approval</span>
                </div>
                <p className="text-xs text-[#8D857A] font-mono">Date: Pending Management Approval</p>
              </div>
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#9C9488]">
              <ShieldCheck className="h-4 w-4 text-[#C6A45C]" />
              <span>Private data encrypted in transit and access-restricted.</span>
            </div>
            <button
              type="submit"
              className="bg-[#C6A45C] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0D] hover:bg-[#D5B777]"
            >
              Review Application
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
