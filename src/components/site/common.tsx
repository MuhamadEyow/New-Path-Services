import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, Info, Check, Phone } from "lucide-react";
import { type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useSettings } from "@/services/store";
import { categories, values, services } from "@/data/content";
import heroConversation from "@/assets/hero-conversation.jpg";
import familyCommunity from "@/assets/family-community.jpg";
import caseManagement from "@/assets/case-management.jpg";
import independentLiving from "@/assets/independent-living.jpg";
import fgdmMeeting from "@/assets/fgdm-meeting.jpg";
import communityWalk from "@/assets/community-walk.jpg";
import logo from "@/assets/NPS Orange Winged Emblem.png";
export const images = {
  hero: heroConversation,
  family: familyCommunity,
  caseManagement,
  independentLiving,
  fgdm: fgdmMeeting,
  community: communityWalk,
};
export function Brand() {
  const s = useSettings();
  return (
    <Link to="/" className="wordmark" aria-label={`${s.name} home`}>
      <img
        className="original-logo"
        src={logo}
        alt="New Path Services NPS emblem"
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
  label = "NEW PATH SERVICES",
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
        <div className="eyebrow">{label}</div>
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
          <h2>Every New Path Begins with a Conversation</h2>
          <p>Connect with our team to learn more about our services and how we may support you.</p>
        </div>
        <div className="actions">
          <Button variant="ink" asChild>
            <Link to="/contact">
              Contact Our Team
              <ArrowRight />
            </Link>
          </Button>
          <Button variant="light" asChild>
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
    <div className="four-grid">
      {values.map((value) => (
        <article className="card value-card" key={value.title}>
          <div className="icon-tile">
            <value.icon />
          </div>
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
          <div className="eyebrow">OUR MISSION</div>
          <h2>
            Empower the individual.
            <br />
            Open the possibilities.
          </h2>
          <p>{s.mission}</p>
        </div>
        <div className="mission-item">
          <div className="eyebrow">OUR VISION</div>
          <h2>
            A strength-based perspective.
            <br />A determined life.
          </h2>
          <p>{s.vision}</p>
        </div>
      </div>
    </section>
  );
}
export function CategoryCards() {
  return (
    <div className="three-grid">
      {categories.map((item, index) => (
        <Link
          className="card service-card"
          to={
            index === 0
              ? "/services/case-management"
              : index === 1
                ? "/services/245d-waivered-services"
                : "/services/fgdm"
          }
          key={item.slug}
        >
          <img
            src={
              index === 0
                ? images.caseManagement
                : index === 1
                  ? images.independentLiving
                  : images.fgdm
            }
            alt={
              index === 0
                ? "A case manager and an adult reviewing a support plan together"
                : index === 1
                  ? "A support professional helping an adult prepare a meal at home"
                  : "A family and facilitator meeting around a table"
            }
            loading="lazy"
          />
          <div className="service-card-body">
            <div className="icon-tile">
              <item.icon />
            </div>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <span className="text-link">
              Learn More
              <ArrowRight />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
export function ServiceCards({ items = services }: { items?: typeof services }) {
  return (
    <div className="three-grid">
      {items.map((item) => (
        <Link
          to="/services/245d/$slug"
          params={{ slug: item.slug }}
          key={item.slug}
          className="card service-grid-card"
        >
          <div className="icon-tile">
            <item.icon />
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
