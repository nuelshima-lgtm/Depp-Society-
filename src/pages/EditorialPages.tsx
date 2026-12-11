import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Film, X } from 'lucide-react';
import {
  FILM_PROJECTS,
  IMAGES,
  NEWS_UPDATES,
  UPCOMING_EVENTS,
} from '../data/catalog';
import { MediaFrame } from '../components/MediaFrame';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <header className="space-y-4 border-b border-white/10 pb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Editorial Charter</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
          About Depp Society
        </h1>
        <p className="text-base text-[#D6CEC2] max-w-3xl leading-relaxed">
          THE ART • THE LEGACY • THE EXPERIENCE — Depp Society exists as an elevated hub for genuine admirers, fine art collectors, film historians, and event hosts seeking transparent, management-reviewed engagement.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        <MediaFrame src={IMAGES.hero} alt="Depp Society Salon" aspectClass="aspect-[4/3] md:h-full" />
        <div className="space-y-5 text-sm text-[#C8C0B4] leading-relaxed">
          <h2 className="font-serif text-2xl text-[#F5EFE6]">Integrity &amp; Transparency</h2>
          <p>
            Every product listing, membership condition, charity pledge disclosure, and appearance booking request on Depp Society adheres to strict verification protocols. We never falsely claim direct personal ownership by the celebrity without formal written authorization, nor do we promise unverified celebrity access.
          </p>
          <p>
            From Castle Fine Art silkscreen provenance and Three Hearts Rum 21+ retail compliance to structured Meet &amp; Greet itinerary reviews, every workflow is architected for clarity and trust.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/fan-club"
              className="bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] hover:bg-[#D5B777]"
            >
              Explore Fan Club
            </Link>
            <Link
              to="/meet-and-greet"
              className="border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5EFE6] hover:border-[#C6A45C]"
            >
              Meet &amp; Greet Desk
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <header className="border-b border-white/10 pb-8 space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Filmography &amp; Direction</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
          Movies &amp; Projects
        </h1>
        <p className="text-sm text-[#C8C0B4] max-w-2xl">
          Recent and upcoming theatrical features, directorial works, and studio-licensed archival releases.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {FILM_PROJECTS.map((project) => (
          <article key={project.id} className="border border-white/10 bg-[#121216] p-7 space-y-4">
            <div className="flex items-center justify-between text-xs text-[#A8A095]">
              <span className="font-mono text-[#C6A45C]">{project.year}</span>
              <span>{project.status}</span>
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#F5EFE6]">{project.title}</h2>
            <p className="text-sm text-[#D6CEC2] leading-relaxed">{project.synopsis}</p>
            <dl className="border-t border-white/10 pt-3 grid grid-cols-2 gap-3 text-xs">
              <div>
                <dt className="text-[#8D857A] uppercase">Role</dt>
                <dd className="text-[#F5EFE6] mt-0.5">{project.role}</dd>
              </div>
              <div>
                <dt className="text-[#8D857A] uppercase">Director</dt>
                <dd className="text-[#F5EFE6] mt-0.5">{project.director}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[#8D857A] uppercase">Studio / Distribution</dt>
                <dd className="text-[#F5EFE6] mt-0.5">{project.distributor}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <div className="border border-[#C6A45C]/30 bg-[#121216] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Film className="h-5 w-5 text-[#C6A45C]" />
          <p className="text-sm text-[#F5EFE6]">
            Looking for licensed theatrical posters and Criterion collector editions?
          </p>
        </div>
        <Link
          to="/store"
          className="inline-flex items-center gap-2 bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] whitespace-nowrap"
        >
          <span>Browse Film Collectibles</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

export function NewsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <header className="border-b border-white/10 pb-8 space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Editorial Dispatches</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
          News &amp; Updates
        </h1>
      </header>

      <div className="space-y-8">
        {NEWS_UPDATES.map((article) => (
          <article key={article.id} className="border border-white/10 bg-[#121216] p-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9488]">
              <span className="text-[#C6A45C]">{article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#F5EFE6]">{article.title}</h2>
            <p className="text-sm text-[#DFD7CA] font-medium">{article.summary}</p>
            <p className="text-sm text-[#BFB7AA] leading-relaxed">{article.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function UpcomingEventsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <header className="border-b border-white/10 pb-8 space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Schedule &amp; Request Windows</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
          Upcoming Events
        </h1>
        <p className="text-sm text-[#C8C0B4] max-w-2xl">
          Confirmed and pending appearance windows. All appearances remain subject to formal schedule authorization and written confirmation.
        </p>
      </header>

      <div className="space-y-6">
        {UPCOMING_EVENTS.map((ev) => (
          <div
            key={ev.id}
            className="border border-white/10 bg-[#121216] p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9488]">
                <span className="text-[#C6A45C] font-medium">{ev.date}</span>
                <span>·</span>
                <span>{ev.city}</span>
                <span>·</span>
                <span>{ev.category}</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5EFE6]">
                {ev.title}
              </h2>
              <p className="text-xs text-[#9C9488]">Venue: {ev.venue}</p>
              <p className="text-sm text-[#C8C0B4]">{ev.notes}</p>
            </div>
            <div className="flex flex-col sm:items-end gap-3 shrink-0">
              <span className="text-xs font-medium text-[#C6A45C]">{ev.availability}</span>
              <Link
                to="/meet-and-greet"
                className="inline-flex items-center gap-2 bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] hover:bg-[#D5B777]"
              >
                <span>Submit Request</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const GALLERY_ITEMS = [
  { id: 'g1', title: 'The Depp Society Screening Salon', category: 'Editorial Architecture', src: IMAGES.hero },
  { id: 'g2', title: 'Christmas Gala Ballroom 2026', category: 'Seasonal Campaign', src: IMAGES.christmas },
  { id: 'g3', title: 'The Bunnyman Genesis Gallery Study', category: 'Fine Art Archive', src: IMAGES.bunnyman },
  { id: 'g4', title: 'Three Hearts Rum Sculpted Bottle', category: 'Spirits Craftsmanship', src: IMAGES.rum },
  { id: 'g5', title: 'Hollywood Vampires Stage Atmosphere', category: 'Live Music', src: IMAGES.vampires },
  { id: 'g6', title: '925 Sterling Silver & Bridle Leather Study', category: 'Jewellery Craft', src: IMAGES.jewellery },
];

export function GalleryPage() {
  const [selected, setSelected] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <header className="border-b border-white/10 pb-8 space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Visual Archive</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
          Gallery
        </h1>
        <p className="text-sm text-[#C8C0B4] max-w-2xl">
          Editorial studies, gallery installations, stage portraits, and artisan craft photography curated across Depp Society.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {GALLERY_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="group text-left border border-white/10 bg-[#121216] overflow-hidden hover:border-[#C6A45C]/45"
          >
            <MediaFrame src={item.src} alt={item.title} aspectClass="aspect-[4/3]" />
            <div className="p-4 space-y-1">
              <p className="text-xs uppercase tracking-widest text-[#C6A45C]">{item.category}</p>
              <h2 className="font-serif text-xl text-[#F5EFE6]">{item.title}</h2>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div className="relative max-w-4xl w-full border border-[#C6A45C]/30 bg-[#121216] p-6 space-y-4">
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 p-2 text-[#BFB7AA] hover:text-[#F5EFE6]"
            >
              <X className="h-5 w-5" />
            </button>
            <MediaFrame src={selected.src} alt={selected.title} aspectClass="aspect-[16/9]" />
            <div>
              <p className="text-xs uppercase tracking-widest text-[#C6A45C]">{selected.category}</p>
              <h3 className="font-serif text-2xl text-[#F5EFE6]">{selected.title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const POLICY_CONTENT: Record<string, { title: string; sections: { heading: string; body: string }[] }> = {
  'privacy-policy': {
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'Private Applicant Records & Photographs',
        body: 'All applicant personal information, identification details, and uploaded 2x2 passport photographs are stored securely in private, access-controlled storage. Applicant photographs are never displayed publicly and are accessible strictly to the applicant and authorized administrators.',
      },
      {
        heading: 'Financial Data Protection',
        body: 'Depp Society never collects or stores banking passwords, PINs, or financial account login credentials. Non-card payment references are used exclusively for manual settlement verification.',
      },
    ],
  },
  'terms-and-conditions': {
    title: 'Terms and Conditions',
    sections: [
      {
        heading: 'Authorized Representations',
        body: 'Depp Society operates transparently and never claims personal ownership by the celebrity without written authorization. All events, memberships, and appearances are governed by verified management approval.',
      },
      {
        heading: 'Intellectual Property & Merchandise',
        body: 'Official merchandise and fine art editions are labeled with verifiable provenance; independent artisan pieces are explicitly distinguished from official releases.',
      },
    ],
  },
  'refund-policy': {
    title: 'Refund Policy',
    sections: [
      {
        heading: 'Merchandise Returns',
        body: 'Unopened physical merchandise in original condition may be requested for return within 14 days of delivery through Customer Support. Custom-framed fine art editions and opened spirits are non-returnable except in cases of documented transit damage.',
      },
      {
        heading: 'Membership & Booking Refunds',
        body: 'Pending booking requests declined by management due to schedule unavailability are eligible for full refund of any cleared booking retainer. Membership cancellation stops all future monthly renewals immediately.',
      },
    ],
  },
  'shipping-policy': {
    title: 'Shipping Policy',
    sections: [
      {
        heading: 'Insured Dispatch & Alcohol Compliance',
        body: 'Standard apparel and collectibles ship within 3–5 business days after payment verification. Fine art editions ship via insured gallery courier. Three Hearts Rum orders are fulfilled strictly through licensed retailers requiring 21+ adult signature.',
      },
    ],
  },
  'membership-terms': {
    title: 'Membership Terms',
    sections: [
      {
        heading: 'Fee & Renewal Transparency',
        body: 'The Fan Club application specifies a $3,750 membership fee. Membership renews automatically each month unless cancelled, subject to clear management confirmation and disclosure of the recurring monthly amount prior to activating recurring billing.',
      },
      {
        heading: 'Monthly Charity Pledge',
        body: 'VIP members specify an additional monthly charity pledge amount above the required membership fee. All charity recipients and payment destinations are verified and disclosed before collection.',
      },
    ],
  },
  'event-booking-terms': {
    title: 'Event Booking Terms',
    sections: [
      {
        heading: 'Rates & Management Approval',
        body: 'Standard Meet & Greet requests start at $346 per hour (1–24 hours; 24-hour bookings require extended review). Special Event Appearances carry separate fixed or proposed starting rates. Payment alone never guarantees an appearance without written management confirmation.',
      },
      {
        heading: 'Accommodation & Transportation',
        body: 'Hosts must propose and cover approved safe, private accommodation and secure ground/air transportation. Do not finalize travel purchases before receiving written management instructions.',
      },
    ],
  },
};

export function PolicyPage() {
  const { slug } = useParams();
  const docData = POLICY_CONTENT[slug || 'privacy-policy'] ?? POLICY_CONTENT['privacy-policy'];

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <header className="border-b border-white/10 pb-6 space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Depp Society Governance</p>
        <h1 className="font-serif text-4xl font-semibold text-[#F5EFE6]">{docData.title}</h1>
      </header>
      <div className="space-y-6">
        {docData.sections.map((sec) => (
          <section key={sec.heading} className="border border-white/10 bg-[#121216] p-6 space-y-2">
            <h2 className="font-serif text-2xl text-[#F5EFE6]">{sec.heading}</h2>
            <p className="text-sm text-[#C8C0B4] leading-relaxed">{sec.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
