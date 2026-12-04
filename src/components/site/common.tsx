import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, Info, Check, Phone } from "lucide-react";
import { type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useSettings } from "@/services/store";
import { categories, values, services } from "@/data/content";
import heroConversationAsset from "@/assets/hero-conversation.jpg.asset.json";
import independentLivingAsset from "@/assets/independent-living.jpg.asset.json";
import caseManagementAsset from "@/assets/case-management.jpg.asset.json";
import fgdmMeetingAsset from "@/assets/fgdm-meeting.jpg.asset.json";
import communityWalkAsset from "@/assets/community-walk.jpg.asset.json";
import logoAsset from "@/assets/nps-supportive-wheel-emblem.png.asset.json";
export const images = {
  hero: heroConversationAsset.url,
  living: independentLivingAsset.url,
  caseManagement: caseManagementAsset.url,
  fgdm: fgdmMeetingAsset.url,
  community: communityWalkAsset.url,
};
export function Brand() {
  const s = useSettings();
  return (
    <Link to="/" className="wordmark" aria-label={`${s.name} home`}>
      <img
        className="original-logo"
        src={logoAsset.url}
        alt="New Path Services NPS supportive wheel emblem"
      />
      <div className="wordmark-name">
        {s.name === "New Path Services, LLC" ? (
          <>
            New Path<span>Services, LLC</span>
          </>
        ) : (
          s.name
        )}
      </div>
    </Link>
  );
}
export function PageHero({
  title,
  description,
  label,
  crumbs = [],
}: {
  title: string;
  description?: string;
  label?: string;
  crumbs?: string[];
}) {
  return (
    <section className="page-banner">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((crumb) => (
            <span key={crumb} className="inline-flex items-center gap-2">
              <ChevronRight />
              {crumb}
            </span>
          ))}
          <ChevronRight />
          <span aria-current="page">{title}</span>
        </nav>
        {label && <div className="eyebrow">{label}</div>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  );
}
export function SectionHeading({
  label,
  title,
  text,
}: {
  label?: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-intro">
      {label && <div className="eyebrow">{label}</div>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
export function SupportButton({
  service = "",
  label = "Get Support",
}: {
  service?: string;
  label?: string;
}) {
  return (
    <Button asChild>
      <Link to="/service-inquiry" search={{ service }}>
        {label}
        <ArrowRight />
      </Link>
    </Button>
  );
}
export function ContactCTA() {
  const s = useSettings();
  return (
    <section className="contact-cta">
      <div className="container">
        <div>
          <h2>Have Questions About Our Services?</h2>
          <p>
            Reach out to our team in Burnsville to discuss your needs or learn how our services may
            fit your goals.
          </p>
        </div>
        <div className="actions">
          <Button variant="ink" asChild>
            <Link to="/contact">
              Contact Our Team
              <ArrowRight />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <a href={`tel:${s.phone}`}>
              <Phone />
              Call {s.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
export function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="notice">
      <Info />
      <div>{children}</div>
    </div>
  );
}
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item}>
          <Check />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
export function Values() {
  return (
    <div className="values-grid">
      {values.map((value, index) => (
        <article className="value-item" key={value.title}>
          <span className="value-num">{String(index + 1).padStart(2, "0")}</span>
          <h3>{value.title}</h3>
          <p>{value.text}</p>
        </article>
      ))}
    </div>
  );
}
export function MissionVision() {
  const s = useSettings();
  return (
    <section className="section dark-band">
      <div className="container split">
        <div className="mission-item">
          <h2>Our Mission</h2>
          <p>{s.mission}</p>
        </div>
        <div className="mission-item">
          <h2>Our Vision</h2>
          <p>{s.vision}</p>
        </div>
      </div>
    </section>
  );
}
export function CategoryCards() {
  const meta = [
    {
      to: "/services/case-management" as const,
      img: images.caseManagement,
      alt: "A case manager and an adult reviewing a planner together at a quiet office table",
    },
    {
      to: "/services/245d-waivered-services" as const,
      img: images.living,
      alt: "An adult preparing lunch in a home kitchen while a support worker assists nearby",
    },
    {
      to: "/services/fgdm" as const,
      img: images.fgdm,
      alt: "Family members and a facilitator seated around a table having a calm discussion",
    },
  ];
  return (
    <div className="category-list">
      {categories.map((item, index) => {
        const entry = meta[index] ?? meta[0]!;
        return (
          <article className="category-row" key={item.slug}>
            <img src={entry.img} alt={entry.alt} loading="lazy" />
            <div className="category-row-body">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <Link className="text-link" to={entry.to}>
                Learn more
                <ArrowRight />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
export function ServiceCards({ items = services }: { items?: typeof services }) {
  return (
    <div className="service-directory">
      {items.map((item) => (
        <Link
          to="/services/245d/$slug"
          params={{ slug: item.slug }}
          key={item.slug}
          className="service-dir-row"
        >
          <span className="service-dir-icon" aria-hidden="true">
            <item.icon />
          </span>
          <div className="service-dir-text">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
          </div>
          <ArrowRight className="service-dir-arrow" aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}
export function Sidebar() {
  const s = useSettings();
  return (
    <aside className="sidebar">
      <h3>Services</h3>
      <Link to="/services/case-management">Waivered Case Management</Link>
      <Link to="/services/245d-waivered-services">245D Waivered Services</Link>
      <Link to="/services/fgdm">Family Group Decision Making Facilitation</Link>
      <hr className="my-5" />
      <h3>Direct Contact</h3>
      <a href={`tel:${s.phone}`}>{s.phone}</a>
      <a className="break-all" href={`mailto:${s.email}`}>
        {s.email}
      </a>
      <div className="actions">
        <SupportButton label="Request Information" />
      </div>
    </aside>
  );
}
          </div>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
          <span className="text-link">
            Learn More
            <ArrowRight />
          </span>
        </Link>
      ))}
    </div>
  );
}
export function Sidebar() {
  const s = useSettings();
  return (
    <aside className="sidebar">
      <h3>Explore our services</h3>
      <Link to="/services/case-management">Waivered Case Management</Link>
      <Link to="/services/245d-waivered-services">245D Waivered Services</Link>
      <Link to="/services/fgdm">Family Group Decision Making Facilitation</Link>
      <hr className="my-5" />
      <h3>Let’s connect</h3>
      <a href={`tel:${s.phone}`}>{s.phone}</a>
      <a className="break-all" href={`mailto:${s.email}`}>
        {s.email}
      </a>
      <div className="actions">
        <SupportButton />
      </div>
    </aside>
  );
}
