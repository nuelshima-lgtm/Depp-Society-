import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  FileUp,
  Lock,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  HOURLY_PRICING_TABLE,
  IMAGES,
  SPECIAL_EVENT_PACKAGES,
} from '../data/catalog';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { MediaFrame } from '../components/MediaFrame';

export function MeetAndGreetPage() {
  const { user, loginWithGoogle, getIdToken, siteConfig } = useApp();
  const [searchParams] = useSearchParams();

  const initialHours = Math.min(24, Math.max(1, Number(searchParams.get('hours') || 1)));
  const initialDate = searchParams.get('date') || '';

  const [hours, setHours] = useState<number>(initialHours);
  const hourlyRate = siteConfig.meetAndGreetHourlyRate || 346;
  const totalPrice = hours * hourlyRate;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('United States');
  const [preferredDate, setPreferredDate] = useState(initialDate);
  const [preferredTime, setPreferredTime] = useState('18:00');
  const [eventLocation, setEventLocation] = useState('');
  const [venue, setVenue] = useState('');
  const [attendeeCount, setAttendeeCount] = useState('4');
  const [purpose, setPurpose] = useState('');
  const [proposedAccommodation, setProposedAccommodation] = useState('');
  const [hotelName, setHotelName] = useState('');
  const [hotelLocation, setHotelLocation] = useState('');
  const [transportationDetails, setTransportationDetails] = useState('');
  const [arrivalDeparturePlans, setArrivalDeparturePlans] = useState('');
  const [additionalRequirements, setAdditionalRequirements] = useState('');
  const [supportingDocFile, setSupportingDocFile] = useState<{
    dataUrl: string;
    name: string;
  } | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [bookingConfirmation, setBookingConfirmation] = useState<{
    referenceCode: string;
    totalPrice: number;
    hours: number;
  } | null>(null);

  useEffect(() => {
    if (user?.email && !email) setEmail(user.email);
    if (user?.displayName && !fullName) setFullName(user.displayName);
  }, [user, email, fullName]);

  const handleDocUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setErrorMsg('Supporting document must be under 4 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSupportingDocFile({ dataUrl: reader.result, name: file.name });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!user || !user.emailVerified) {
      setErrorMsg('Please sign in with Google to submit a verified booking request.');
      return;
    }

    setSubmitting(true);
    try {
      const idToken = await getIdToken();
      // Verify total server-side
      const calcRes = await fetch('/api/bookings/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hours, hourlyRate }),
      });
      const calcData = await calcRes.json();
      if (!calcRes.ok) throw new Error(calcData.error || 'Unable to verify calculation.');

      let supportingDocRef = '';
      if (supportingDocFile && idToken) {
        const upRes = await fetch('/api/uploads/supporting-doc', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
          },
          body: JSON.stringify({
            dataUrl: supportingDocFile.dataUrl,
            fileName: supportingDocFile.name,
          }),
        });
        const upJson = await upRes.json();
        if (upRes.ok && upJson.docRef) supportingDocRef = upJson.docRef;
      }

      const referenceCode = `DS-MNG-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

      await addDoc(collection(db, 'bookings'), {
        ownerUid: user.uid,
        referenceCode,
        bookingType: 'Standard Hourly',
        eventCategory: 'Standard Meet & Greet (Hourly)',
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        country: country.trim(),
        preferredDate,
        preferredTime,
        hours,
        hourlyRateSnapshot: hourlyRate,
        totalPrice: calcData.totalPrice,
        extendedReviewRequired: hours === 24,
        eventLocation: eventLocation.trim(),
        venue: venue.trim(),
        attendeeCount: Math.max(1, Number(attendeeCount) || 1),
        purpose: purpose.trim(),
        proposedAccommodation: proposedAccommodation.trim(),
        hotelName: hotelName.trim(),
        hotelLocation: hotelLocation.trim(),
        transportationDetails: transportationDetails.trim(),
        arrivalDeparturePlans: arrivalDeparturePlans.trim(),
        additionalRequirements: additionalRequirements.trim(),
        supportingDocRef,
        status: 'Pending Availability & Review',
        managementNotes: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setBookingConfirmation({
        referenceCode,
        totalPrice: calcData.totalPrice,
        hours,
      });
    } catch (err) {
      if (err instanceof Error && err.message.includes('Missing or insufficient permissions')) {
        handleFirestoreError(err, OperationType.CREATE, 'bookings');
      }
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit booking request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-14">
      <header className="border-b border-white/10 pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">
            Category A · Standard Meet &amp; Greet — Hourly Booking
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
            Meet &amp; Greet Booking
          </h1>
          <p className="text-sm text-[#C8C0B4]">
            Standard Meet &amp; Greet requests are calculated at{' '}
            <strong className="text-[#C6A45C] font-mono">${hourlyRate} PER HOUR</strong> for 1 to 24 hours. Fixed-price private appearances are listed separately under Special Event Appearances.
          </p>
        </div>
        <Link
          to="/special-events"
          className="inline-flex items-center border border-[#C6A45C]/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A45C] hover:bg-[#C6A45C]/10 whitespace-nowrap"
        >
          View Special Event Appearances
        </Link>
      </header>

      {/* Live Price Calculator + 1-24 Hour Table */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 border border-[#C6A45C]/30 bg-[#121216] p-7 space-y-6">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-[#C6A45C]">Live Duration Calculator</p>
            <h2 className="font-serif text-2xl text-[#F5EFE6]">Select Duration (1–24 Hours)</h2>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-[#BFB7AA]">Selected Hours</span>
              <span className="font-mono text-[#C6A45C] tabular-nums">
                {hours} {hours === 1 ? 'hour' : 'hours'}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={24}
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              className="w-full accent-[#C6A45C]"
            />
            <select
              aria-label="Select hours"
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 font-mono text-sm text-[#F5EFE6]"
            >
              {HOURLY_PRICING_TABLE.map((row) => (
                <option key={row.hours} value={row.hours}>
                  {row.hours} {row.hours === 1 ? 'hour' : 'hours'} — ${(row.hours * hourlyRate).toLocaleString('en-US')}
                </option>
              ))}
            </select>
          </div>

          <div className="border-t border-white/10 pt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#9C9488]">Hourly Rate</span>
              <span className="font-mono tabular-nums">${hourlyRate.toLocaleString('en-US')} / hr</span>
            </div>
            <div className="flex justify-between text-lg font-semibold">
              <span className="text-[#F5EFE6]">Total Booking Fee</span>
              <span className="font-mono text-[#C6A45C] tabular-nums">
                ${totalPrice.toLocaleString('en-US')} USD
              </span>
            </div>
          </div>

          {hours === 24 && (
            <div className="border border-[#C6A45C]/50 bg-[#1B150E] p-4 flex items-start gap-3 text-xs text-[#F5EFE6]">
              <ShieldAlert className="h-4 w-4 text-[#C6A45C] shrink-0 mt-0.5" />
              <span>
                24-Hour Extended Booking Notice: A 24-hour request is treated as an extended booking requiring special management review and is not automatically guaranteed.
              </span>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 border border-white/10 bg-[#121216] p-7 space-y-4">
          <h2 className="font-serif text-2xl text-[#F5EFE6]">
            Standard Meet &amp; Greet — 1 to 24 Hour Pricing Schedule
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 text-xs">
            {HOURLY_PRICING_TABLE.map((row) => {
              const computed = row.hours * hourlyRate;
              const selected = row.hours === hours;
              return (
                <button
                  key={row.hours}
                  type="button"
                  onClick={() => setHours(row.hours)}
                  className={`flex items-center justify-between border px-3 py-2 text-left transition-colors ${
                    selected
                      ? 'border-[#C6A45C] bg-[#C6A45C]/15 text-[#F5EFE6]'
                      : 'border-white/10 bg-[#0B0B0D] text-[#BFB7AA] hover:border-white/30'
                  }`}
                >
                  <span>{row.hours}h</span>
                  <span className="font-mono tabular-nums text-[#C6A45C]">
                    ${computed.toLocaleString('en-US')}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#8D857A]">
            Booking fee is strictly separate from client-arranged accommodation and transportation expenses. Payment alone does not guarantee an appearance without written management confirmation.
          </p>
        </div>
      </section>

      {/* Mandatory Accommodation & Transportation Requirements */}
      <section className="border border-white/10 bg-[#121216] p-7 sm:p-9 space-y-5">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Mandatory Logistics</p>
          <h2 className="font-serif text-3xl text-[#F5EFE6]">
            Accommodation &amp; Transportation Requirements
          </h2>
          <p className="text-sm text-[#C8C0B4]">
            The customer or event organizer must arrange and cover the cost of suitable, safe, and comfortable accommodation and transportation, subject to written requirements approved by authorized management.
          </p>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#D6CEC2]">
          {[
            '1. Suitable accommodation must be arranged when an overnight stay is necessary.',
            '2. Accommodation must meet management’s security, privacy, comfort, and location requirements.',
            '3. Suitable transportation must be arranged for arrival, departure, and approved local movements.',
            '4. Transportation must meet management’s safety and security requirements.',
            '5. The customer must submit proposed accommodation and transportation details for review.',
            '6. The full itinerary must be agreed upon in writing prior to final confirmation.',
            '7. All additional expenses must be disclosed transparently before confirmation.',
            '8. Do not book or finalize travel or accommodation before receiving written management instructions.',
            '9. All arrangements must comply with applicable safety, local, and international travel requirements.',
          ].map((clause) => (
            <li key={clause} className="border border-white/10 bg-[#0B0B0D] p-4 leading-relaxed">
              {clause}
            </li>
          ))}
        </ol>
      </section>

      {/* Booking Submission Form */}
      {bookingConfirmation ? (
        <div className="border border-[#C6A45C]/40 bg-[#121216] p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#C6A45C]">
            <CheckCircle2 className="h-6 w-6" />
            <span className="text-xs uppercase tracking-widest">Booking Request Submitted</span>
          </div>
          <h2 className="font-serif text-3xl text-[#F5EFE6]">
            Reference: <span className="font-mono text-[#C6A45C]">{bookingConfirmation.referenceCode}</span>
          </h2>
          <p className="text-sm text-[#D6CEC2]">
            Requested {bookingConfirmation.hours} hours (${bookingConfirmation.totalPrice.toLocaleString('en-US')} USD). Your request remains{' '}
            <strong>Pending Availability &amp; Review</strong> until authorized management verifies schedule availability and approves travel and accommodation arrangements in writing.
          </p>
          <Link
            to="/orders"
            className="inline-block bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
          >
            Track Booking in My Orders &amp; Records
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="border border-white/10 bg-[#121216] p-7 sm:p-9 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <h2 className="font-serif text-3xl text-[#F5EFE6]">
              Standard Meet &amp; Greet Request Form
            </h2>
            {!user && (
              <button
                type="button"
                onClick={() => void loginWithGoogle()}
                className="inline-flex items-center gap-2 bg-[#C6A45C] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Sign in with Google to Submit</span>
              </button>
            )}
          </div>

          {errorMsg && (
            <div className="border border-[#E57373]/50 bg-[#241215] p-4 flex items-center gap-3 text-sm">
              <AlertCircle className="h-5 w-5 text-[#E57373]" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Full Name *</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Email Address *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Phone *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Country *</label>
              <input
                type="text"
                required
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Preferred Date *</label>
              <input
                type="date"
                required
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Preferred Time *</label>
              <input
                type="time"
                required
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Event City / Location *</label>
              <input
                type="text"
                required
                value={eventLocation}
                onChange={(e) => setEventLocation(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Venue Name *</label>
              <input
                type="text"
                required
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Number of Attendees *</label>
              <input
                type="number"
                min={1}
                required
                value={attendeeCount}
                onChange={(e) => setAttendeeCount(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
            </div>
            <div className="md:col-span-3">
              <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Purpose of Meeting *</label>
              <textarea
                rows={2}
                required
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Proposed Accommodation *</label>
              <input
                type="text"
                required
                placeholder="e.g., 5-Star Private Suite"
                value={proposedAccommodation}
                onChange={(e) => setProposedAccommodation(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Hotel Name</label>
              <input
                type="text"
                value={hotelName}
                onChange={(e) => setHotelName(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Hotel Location</label>
              <input
                type="text"
                value={hotelLocation}
                onChange={(e) => setHotelLocation(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Transportation Arrangements *</label>
              <input
                type="text"
                required
                placeholder="Private chauffeur SUV / security escort details"
                value={transportationDetails}
                onChange={(e) => setTransportationDetails(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Arrival &amp; Departure Plans *</label>
              <input
                type="text"
                required
                placeholder="Airport / FBO / transfers"
                value={arrivalDeparturePlans}
                onChange={(e) => setArrivalDeparturePlans(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">Additional Requirements</label>
              <input
                type="text"
                value={additionalRequirements}
                onChange={(e) => setAdditionalRequirements(e.target.value)}
                className="w-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#BFB7AA] mb-1.5">
                Supporting Document (PDF/JPG/PNG)
              </label>
              <label className="flex items-center gap-2 border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-xs text-[#C6A45C] cursor-pointer hover:border-[#C6A45C]">
                <FileUp className="h-4 w-4" />
                <span className="truncate">{supportingDocFile ? supportingDocFile.name : 'Attach Itinerary / Venue Brief'}</span>
                <input type="file" accept=".pdf,image/jpeg,image/png" onChange={handleDocUpload} className="sr-only" />
              </label>
            </div>
          </div>

          <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm">
              <span className="text-[#9C9488]">Calculated Fee ({hours}h × ${hourlyRate}): </span>
              <strong className="font-mono text-xl text-[#C6A45C] tabular-nums">
                ${totalPrice.toLocaleString('en-US')} USD
              </strong>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#C6A45C] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] hover:bg-[#D5B777] disabled:opacity-50"
            >
              {submitting ? 'Submitting Request...' : 'Submit Meet & Greet Request'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export function SpecialEventsPage() {
  const { user, loginWithGoogle } = useApp();
  const [selectedPkg, setSelectedPkg] = useState(SPECIAL_EVENT_PACKAGES[0]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('United States');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('19:30');
  const [eventLocation, setEventLocation] = useState('');
  const [venue, setVenue] = useState('');
  const [attendeeCount, setAttendeeCount] = useState('40');
  const [proposedAccommodation, setProposedAccommodation] = useState('');
  const [transportationDetails, setTransportationDetails] = useState('');
  const [arrivalDeparturePlans, setArrivalDeparturePlans] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (user?.email && !email) setEmail(user.email);
    if (user?.displayName && !fullName) setFullName(user.displayName);
  }, [user, email, fullName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!user || !user.emailVerified) {
      setErrorMsg('Please sign in with Google to submit a Special Event appearance request.');
      return;
    }
    setSubmitting(true);
    try {
      const referenceCode = `DS-EVT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      await addDoc(collection(db, 'bookings'), {
        ownerUid: user.uid,
        referenceCode,
        bookingType: 'Special Event',
        eventCategory: selectedPkg.title,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        country: country.trim(),
        preferredDate,
        preferredTime,
        hours: 0,
        hourlyRateSnapshot: 0,
        totalPrice: selectedPkg.price,
        extendedReviewRequired: false,
        eventLocation: eventLocation.trim(),
        venue: venue.trim(),
        attendeeCount: Math.max(1, Number(attendeeCount) || 1),
        purpose: `${selectedPkg.title} (${selectedPkg.tierType})`,
        proposedAccommodation: proposedAccommodation.trim(),
        hotelName: '',
        hotelLocation: '',
        transportationDetails: transportationDetails.trim(),
        arrivalDeparturePlans: arrivalDeparturePlans.trim(),
        additionalRequirements: selectedPkg.requirementsSummary,
        supportingDocRef: '',
        status: 'Pending Availability & Review',
        managementNotes: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setConfirmationRef(referenceCode);
    } catch (err) {
      if (err instanceof Error && err.message.includes('Missing or insufficient permissions')) {
        handleFirestoreError(err, OperationType.CREATE, 'bookings');
      }
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit special event request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      <header className="border-b border-white/10 pb-8 space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">
          Category B · Special Event Appearances
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
          Special Event Appearances
        </h1>
        <p className="max-w-3xl text-sm text-[#C8C0B4]">
          Dedicated fixed-rate and proposed starting categories kept strictly separate from the $346 hourly Meet &amp; Greet structure. All appearances remain subject to actual schedule availability, written authorization, and approved travel arrangements.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SPECIAL_EVENT_PACKAGES.map((pkg) => {
          const active = selectedPkg.id === pkg.id;
          return (
            <div
              key={pkg.id}
              className={`flex flex-col justify-between border p-6 transition-colors ${
                active
                  ? 'border-[#C6A45C] bg-[#171513]'
                  : 'border-white/10 bg-[#121216] hover:border-white/30'
              }`}
            >
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-wider text-[#C6A45C]">{pkg.tierType}</p>
                <h2 className="font-serif text-2xl font-semibold text-[#F5EFE6]">{pkg.title}</h2>
                <p className="font-mono text-2xl text-[#F5EFE6] tabular-nums">
                  ${pkg.price.toLocaleString('en-US')} USD
                </p>
                <p className="text-xs text-[#9C9488]">{pkg.durationSummary}</p>
                <p className="text-sm text-[#C8C0B4]">{pkg.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPkg(pkg)}
                className={`mt-5 w-full py-2.5 text-xs font-semibold uppercase tracking-[0.14em] ${
                  active
                    ? 'bg-[#C6A45C] text-[#0B0B0D]'
                    : 'border border-white/20 text-[#F5EFE6] hover:border-[#C6A45C]'
                }`}
              >
                {active ? 'Selected for Inquiry' : 'Select Appearance'}
              </button>
            </div>
          );
        })}
      </div>

      {confirmationRef ? (
        <div className="border border-[#C6A45C]/40 bg-[#121216] p-8 space-y-3">
          <h3 className="font-serif text-3xl text-[#F5EFE6]">
            Special Event Request Logged — <span className="font-mono text-[#C6A45C]">{confirmationRef}</span>
          </h3>
          <p className="text-sm text-[#D6CEC2]">
            Requested {selectedPkg.title} (${selectedPkg.price.toLocaleString('en-US')} USD). Status: Pending Availability &amp; Review.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="border border-white/10 bg-[#121216] p-7 sm:p-9 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#C6A45C]">{selectedPkg.tierType}</p>
              <h3 className="font-serif text-2xl text-[#F5EFE6]">
                Request: {selectedPkg.title} — ${selectedPkg.price.toLocaleString('en-US')} USD
              </h3>
            </div>
            {!user && (
              <button
                type="button"
                onClick={() => void loginWithGoogle()}
                className="bg-[#C6A45C] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
              >
                Sign in with Google
              </button>
            )}
          </div>

          {errorMsg && <p className="text-sm text-[#E57373]">{errorMsg}</p>}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              required
              placeholder="Organizer Full Name *"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
            />
            <input
              type="email"
              required
              placeholder="Email Address *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
            />
            <input
              type="tel"
              required
              placeholder="Phone *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
            />
            <input
              type="text"
              required
              placeholder="Country *"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
            />
            <input
              type="date"
              required
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
            />
            <input
              type="time"
              required
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
            />
            <input
              type="text"
              required
              placeholder="Event City / Location *"
              value={eventLocation}
              onChange={(e) => setEventLocation(e.target.value)}
              className="border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
            />
            <input
              type="text"
              required
              placeholder="Venue Name *"
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              className="border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
            />
            <input
              type="number"
              min={1}
              required
              placeholder="Expected Guests *"
              value={attendeeCount}
              onChange={(e) => setAttendeeCount(e.target.value)}
              className="border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
            />
            <input
              type="text"
              required
              placeholder="Proposed Accommodation Details *"
              value={proposedAccommodation}
              onChange={(e) => setProposedAccommodation(e.target.value)}
              className="border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
            />
            <input
              type="text"
              required
              placeholder="Proposed Ground/Security Transportation *"
              value={transportationDetails}
              onChange={(e) => setTransportationDetails(e.target.value)}
              className="border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
            />
            <input
              type="text"
              required
              placeholder="Arrival & Departure Plans *"
              value={arrivalDeparturePlans}
              onChange={(e) => setArrivalDeparturePlans(e.target.value)}
              className="border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="bg-[#C6A45C] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D]"
          >
            {submitting ? 'Submitting...' : 'Submit Special Event Request'}
          </button>
        </form>
      )}
    </div>
  );
}

export function SeasonalCampaignsPage() {
  const { activeCampaign, campaigns, siteConfig } = useApp();
  const [selectedCampaign, setSelectedCampaign] = useState(activeCampaign);
  const [calcHours, setCalcHours] = useState(2);
  const [preferredDate, setPreferredDate] = useState('2026-12-24');

  const hourlyRate = siteConfig.meetAndGreetHourlyRate || 346;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      {/* Primary Active Campaign Banner (Christmas Meet & Greet Experience 2026) */}
      <section className="border border-[#C6A45C]/35 bg-[#140E11] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7">
            <MediaFrame
              src={selectedCampaign.image || IMAGES.christmas}
              alt={selectedCampaign.title}
              aspectClass="aspect-[16/9] lg:h-full"
            />
          </div>
          <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A45C]">
                <span>{selectedCampaign.season} Campaign</span>
                <span>·</span>
                <span>{selectedCampaign.status}</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5EFE6]">
                {selectedCampaign.title}
              </h1>
              <p className="font-serif italic text-xl text-[#DFD7CA]">{selectedCampaign.headline}</p>
              <p className="text-sm text-[#C8C0B4] leading-relaxed">{selectedCampaign.message}</p>
            </div>

            <div className="border border-white/10 bg-[#0B0B0D] p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[#9C9488] uppercase mb-1">Hours (1–24)</label>
                  <select
                    value={calcHours}
                    onChange={(e) => setCalcHours(Number(e.target.value))}
                    className="w-full border border-white/15 bg-[#121216] px-3 py-2 font-mono text-[#F5EFE6]"
                  >
                    {HOURLY_PRICING_TABLE.map((h) => (
                      <option key={h.hours} value={h.hours}>
                        {h.hours} {h.hours === 1 ? 'hr' : 'hrs'}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[#9C9488] uppercase mb-1">Availability Date</label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full border border-white/15 bg-[#121216] px-3 py-2 font-mono text-[#F5EFE6]"
                  />
                </div>
              </div>

              <div className="flex items-baseline justify-between border-t border-white/10 pt-3">
                <span className="text-xs text-[#9C9488]">
                  Rate ${hourlyRate}/hr × {calcHours}h
                </span>
                <span className="font-mono text-2xl text-[#C6A45C] tabular-nums">
                  ${(calcHours * hourlyRate).toLocaleString('en-US')}
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to={`/meet-and-greet?hours=${calcHours}&date=${encodeURIComponent(preferredDate)}`}
                  className="flex-1 text-center bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] hover:bg-[#D5B777]"
                >
                  Book Now
                </Link>
                <Link
                  to="/support"
                  className="border border-white/20 px-4 py-2.5 text-xs uppercase tracking-wider text-[#F5EFE6] hover:border-[#C6A45C]"
                >
                  Support
                </Link>
              </div>
              <p className="text-xs text-[#8D857A]">
                All seasonal requests remain subject to management review, approved travel &amp; accommodation arrangements, and written confirmation. A seasonal meeting is not automatically guaranteed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Future Seasonal Campaigns Calendar */}
      <section className="space-y-6">
        <div className="border-b border-white/10 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Annual Calendar</p>
            <h2 className="font-serif text-3xl text-[#F5EFE6]">
              Seasonal Meet &amp; Greet Campaigns
            </h2>
          </div>
          <p className="text-xs text-[#9C9488]">
            Automatically switches by calendar date · Editable &amp; schedulable by QV Management
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((camp) => (
            <button
              key={camp.id}
              type="button"
              onClick={() => setSelectedCampaign(camp)}
              className={`text-left border p-6 space-y-3 transition-colors ${
                selectedCampaign.id === camp.id
                  ? 'border-[#C6A45C] bg-[#171513]'
                  : 'border-white/10 bg-[#121216] hover:border-white/30'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-[#9C9488]">
                <span className="uppercase tracking-wider text-[#C6A45C]">{camp.season}</span>
                <span>{camp.status}</span>
              </div>
              <h3 className="font-serif text-2xl text-[#F5EFE6]">{camp.title}</h3>
              <p className="text-xs text-[#BFB7AA] line-clamp-2">{camp.message}</p>
              <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs font-mono text-[#9C9488]">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-[#C6A45C]" />
                  {camp.startDate} → {camp.endDate}
                </span>
                <span className="inline-flex items-center gap-1 text-[#C6A45C]">
                  <Clock className="h-3.5 w-3.5" />
                  ${hourlyRate}/hr
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
