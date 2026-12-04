import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Search,
  Download,
  Mail,
  Phone,
  MapPin,
  Compass,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSettings } from "@/services/store";
import { filterServices } from "@/services/mock";
import {
  services,
  pride,
  beliefs,
  caseDescription,
  fgdmDescription,
  fgdmAvailability,
} from "@/data/content";
import {
  CategoryCards,
  ContactCTA,
  images,
  MissionVision,
  PageHero,
  SectionHeading,
  Values,
  CheckList,
  SupportButton,
  ServiceCards,
  Sidebar,
  Notice,
} from "./common";
export function HomePage() {
  const s = useSettings();
  return (
    <>
      <section className="home-hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow">NEW PATH SERVICES, LLC</div>
            <h1>{s.heading}</h1>
            <p className="hero-description">{s.description}</p>
            <p className="hero-tagline">{s.tagline}</p>
            <div className="actions">
              <Button asChild>
                <Link to="/services">
                  Learn About Our Services
                  <ArrowRight />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/contact">Contact Our Team</Link>
              </Button>
            </div>
          </div>
          <div className="hero-media">
            <img
              src={images.hero}
              alt="A support professional and an adult who uses a wheelchair having a calm conversation at a wooden table"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>
      <section className="principles">
        <div className="container">
          {[
            "Person-Centered Support",
            "Cultural Humility",
            "Respect for Individual Choice",
            "Dignity & Independence",
          ].map((item) => (
            <div className="principle" key={item}>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="section white-band">
        <div className="container">
          <div className="section-header">
            <SectionHeading
              title="Our Services"
              text="We offer Waivered Case Management, 245D Waivered Services, and Family Group Decision Making Facilitation."
            />
            <Link className="text-link" to="/services">
              View all services
              <ArrowRight />
            </Link>
          </div>
          <CategoryCards />
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <SectionHeading
              title="How We Work With Individuals and Families"
              text="Based in Burnsville, Minnesota, New Path Services works alongside individuals, families, and support teams to build practical services around each person's own goals."
            />
            <CheckList items={pride} />
            <Button variant="outline" asChild>
              <Link to="/about">
                About New Path Services
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <img
            className="photo"
            src={images.community}
            alt="A support professional and a young adult walking and talking along a tree-lined neighborhood sidewalk"
            loading="lazy"
          />
        </div>
      </section>
      <MissionVision />
      <section className="section">
        <div className="container">
          <div className="section-header">
            <SectionHeading title="Our Core Values" />
          </div>
          <Values />
        </div>
      </section>
      <section className="section white-band">
        <div className="container">
          <div className="section-header">
            <SectionHeading
              title="245D Waivered Services"
              text="We provide 14 individualized 245D services supporting daily living, home routines, employment, and respite."
            />
            <Button variant="outline" asChild>
              <Link to="/services/245d-waivered-services">
                View All 14 Services
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="service-compact-grid">
            {services
              .filter((item) =>
                [
                  "independent-living-skills-training",
                  "companion-services",
                  "homemaker-services",
                  "personal-support",
                  "respite-care-services",
                  "supported-employment",
                ].includes(item.slug),
              )
              .map((item) => (
                <Link
                  className="service-mini"
                  to="/services/245d/$slug"
                  params={{ slug: item.slug }}
                  key={item.slug}
                >
                  <item.icon />
                  <span>{item.name}</span>
                  <ArrowRight />
                </Link>
              ))}
          </div>
        </div>
      </section>
      <section className="section soft-band">
        <div className="container home-closing-grid">
          <div className="info-panel">
            <h2>Careers at New Path Services</h2>
            <p>
              We welcome general employment applications from people who value respect, cultural
              humility, and person-centered support.
            </p>
            <div className="actions">
              <Button variant="outline" asChild>
                <Link to="/careers">
                  Careers & Application
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
          <div className="info-panel">
            <h2>Contact Our Office</h2>
            <p>
              {s.name} · {s.address}
            </p>
            <div className="home-closing-links">
              <a href={`tel:${s.phone}`}>
                <Phone />
                {s.phone}
              </a>
              <a href={`mailto:${s.email}`}>
                <Mail />
                {s.email}
              </a>
            </div>
            <div className="actions">
              <Button asChild>
                <Link to="/contact">
                  Contact Our Team
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export function AboutPage() {
  const s = useSettings();
  return (
    <>
      <PageHero
        title="About New Path Services"
        description="Person-centered disability and family support services based in Burnsville, Minnesota."
      />
      <section className="section white-band">
        <div className="container split">
          <div>
            <SectionHeading title="Our Story" />
            <p className="mt-5 text-muted-foreground editorial-text">{s.about}</p>
            <h3 className="mt-8">What We Take Pride In</h3>
            <CheckList items={pride} />
          </div>
          <img
            className="photo"
            src={images.living}
            alt="An adult preparing lunch in a home kitchen while a support professional assists nearby"
          />
        </div>
      </section>
      <section className="section">
        <div className="container mission-light-grid">
          <div className="mission-light-item">
            <h2>Our Mission</h2>
            <p>{s.mission}</p>
          </div>
          <div className="mission-light-item">
            <h2>Our Vision</h2>
            <p>{s.vision}</p>
          </div>
        </div>
      </section>
      <section className="section white-band">
        <div className="container">
          <div className="section-header">
            <SectionHeading
              title="What Matters to Us"
              text="Our services are grounded in respect for each individual's voice, rights, privacy, and support network."
            />
          </div>
          <Values />
          <div className="split mt-14">
            <div>
              <h3>Our Beliefs</h3>
              <CheckList items={beliefs} />
            </div>
            <div className="leadership-box">
              <h3>Leadership</h3>
              <p className="leadership-name">{s.director}</p>
              <p className="leadership-role">Executive Director · {s.name}</p>
              <div className="home-closing-links mt-5">
                <a href={`tel:${s.phone}`}>
                  <Phone />
                  {s.phone}
                </a>
                <a className="break-all" href={`mailto:${s.email}`}>
                  <Mail />
                  {s.email}
                </a>
                <span>
                  <MapPin />
                  {s.address}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
export function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        description="Waivered Case Management, 245D Waivered Services, and Family Group Decision Making Facilitation."
      />
      <section className="section white-band">
        <div className="container">
          <div className="section-header">
            <SectionHeading
              title="Core Service Areas"
              text="Select a service area below to read how we work and what each program involves."
            />
          </div>
          <CategoryCards />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-header">
            <SectionHeading
              title="245D Waivered Services Directory"
              text="Browse all 14 individualized 245D services we offer."
            />
            <Link className="text-link" to="/services/245d-waivered-services">
              Search all 14 services
              <ArrowRight />
            </Link>
          </div>
          <ServiceCards />
        </div>
      </section>
      <section className="section soft-band">
        <div className="container split">
          <SectionHeading
            title="How We Approach Support"
            text="Services and supports are shaped around each individual's interests, priorities, and chosen support team."
          />
          <CheckList
            items={[
              "Recognizing individual strengths and abilities.",
              "Practicing cultural humility.",
              "Respecting dignity, privacy, and individual choice.",
            ]}
          />
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
export function DirectoryPage() {
  const [query, setQuery] = useState("");
  const filtered = filterServices(services, query);
  return (
    <>
      <PageHero
        title="245D Waivered Services"
        description="Browse or search our 14 individualized 245D services."
        crumbs={["Our Services"]}
      />
      <section className="section white-band">
        <div className="container">
          <div className="directory-tools">
            <div className="search-wrap">
              <Search />
              <input
                aria-label="Search our services"
                placeholder="Search our services..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <span className="text-muted-foreground text-sm" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? "service" : "services"} found
            </span>
          </div>
          {filtered.length ? (
            <ServiceCards items={filtered} />
          ) : (
            <div className="empty-state">
              <Search size={38} />
              <h3>No services found</h3>
              <p>Try another service name or a broader search.</p>
              <Button onClick={() => setQuery("")} variant="outline">
                Clear Search
              </Button>
            </div>
          )}
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
export function CategoryDetail({ category }: { category: "case-management" | "fgdm" }) {
  const fgdm = category === "fgdm";
  const title = fgdm
    ? "Family Group Decision Making Facilitation (FGDM)"
    : "Waivered Case Management";
  return (
    <>
      <PageHero
        title={title}
        crumbs={["Our Services"]}
        description={
          fgdm
            ? "Independent facilitation bringing families and agency personnel together to plan for safety and well-being."
            : "Person-centered case management guided by each individual's strengths, interests, and chosen team."
        }
      />
      <section className="section white-band">
        <div className="container content-sidebar">
          <div>
            <img
              className="photo mb-8"
              src={fgdm ? images.fgdm : images.caseManagement}
              alt={
                fgdm
                  ? "Family members and a facilitator seated around a wooden meeting table having a respectful discussion"
                  : "A case manager and an adult reviewing a planner and notes together at an office table"
              }
            />
            <div className="prose">
              <h2>{fgdm ? "How FGDM Works" : "Our Case Management Approach"}</h2>
              <p>{fgdm ? fgdmDescription : caseDescription}</p>
              {fgdm && <Notice>{fgdmAvailability}</Notice>}
              <CheckList
                items={
                  fgdm
                    ? [
                        "Family Participation",
                        "Independent Facilitation",
                        "Collaborative Planning",
                        "Respect for Family Diversity",
                        "Safety and Well-Being",
                      ]
                    : [
                        "Person-Centered Approach",
                        "Individual Strengths and Abilities",
                        "Individual Choice",
                        "Culturally Appropriate Support",
                        "Personalized Services",
                        "Dignity and Meaningful Living",
                      ]
                }
              />
              <div className="actions">
                <SupportButton service={category} />
                <Button variant="outline" asChild>
                  <Link to="/contact">Contact Our Team</Link>
                </Button>
              </div>
            </div>
          </div>
          <Sidebar />
        </div>
      </section>
    </>
  );
}
export function IndividualServicePage({ slug }: { slug: string }) {
  const service = services.find((item) => item.slug === slug);
  if (!service) return <NotFoundPage />;
  const currentIndex = services.findIndex((item) => item.slug === slug);
  const related = [1, 2, 3]
    .map((offset) => services[(currentIndex + offset) % services.length])
    .filter((item): item is (typeof services)[number] => Boolean(item));
  return (
    <>
      <PageHero
        title={service.name}
        crumbs={["Our Services", "245D Waivered Services"]}
        description={service.description}
      />
      <section className="section white-band">
        <div className="container content-sidebar">
          <div>
            <div className="prose">
              <div className="service-detail-heading">
                <span className="service-dir-icon" aria-hidden="true">
                  <service.icon />
                </span>
                <h2>Overview</h2>
              </div>
              <p>{service.description}</p>
              <h2>How We Provide Support</h2>
              <p>
                Every person we work with has distinct preferences, routines, and goals. We
                coordinate with the individual and their chosen support team so services reflect
                their priorities and support daily independence.
              </p>
              <CheckList
                items={[
                  "Centered on the individual's own strengths and goals.",
                  "Guided by personal choice and the individual's support team.",
                  "Delivered with respect for dignity, privacy, and culture.",
                ]}
              />
              <div className="actions">
                <SupportButton service={service.slug} />
                <Button variant="outline" asChild>
                  <Link to="/services/245d-waivered-services">Back to All Services</Link>
                </Button>
              </div>
            </div>
            <div className="related-services">
              <h2>Other 245D Services</h2>
              <ServiceCards items={related} />
            </div>
          </div>
          <Sidebar />
        </div>
      </section>
    </>
  );
}
export function CareersPage() {
  return (
    <>
      <PageHero
        title="Careers at New Path Services"
        description="Learn about our values and how to submit a general employment application."
      />
      <section className="section white-band">
        <div className="container split">
          <div>
            <SectionHeading
              title="Working With New Path Services"
              text="We welcome general employment applications from individuals who share our commitment to respectful, person-centered disability and family support."
            />
            <CheckList
              items={[
                "Respect for individuality, race, culture, and ethnicity.",
                "Practicing cultural humility in day-to-day work.",
                "Encouraging independence and individual choice.",
                "Honoring basic human dignity and privacy.",
              ]}
            />
          </div>
          <img
            className="photo"
            src={images.community}
            alt="A support professional and a young adult walking together along a quiet neighborhood sidewalk"
          />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-header">
            <SectionHeading title="Our Organizational Values" />
          </div>
          <Values />
        </div>
      </section>
      <section className="section soft-band">
        <div className="container split">
          <div>
            <SectionHeading
              title="Employment Application"
              text="You can complete a general employment application online or download our original application document. No specific current job openings are listed at this time."
            />
            <Notice>
              The online application is a demonstration only and is not transmitted to the company.
              Contact our team about submitting an actual application.
            </Notice>
          </div>
          <div className="info-panel form-stack">
            <Button asChild size="lg">
              <Link to="/careers/apply">
                Complete Online Application
                <ArrowRight />
              </Link>
            </Button>
            <Button variant="outline" asChild size="lg">
              <a href="/documents/employment-application.docx" download>
                <Download />
                Download Employment Application Form
              </a>
            </Button>
            <Button variant="ghost" asChild>
              <Link to="/contact">
                Contact Our Team
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
export function PolicyPage({ accessibility = false }: { accessibility?: boolean }) {
  const s = useSettings();
  const sections = accessibility
    ? [
        [
          "Accessible Navigation",
          "Navigation uses meaningful links, a skip-to-content link, visible focus indicators, and keyboard-accessible menus.",
        ],
        [
          "Keyboard Support",
          "Interactive controls can be reached with a keyboard. Menus and dialogs support dismissal using Escape.",
        ],
        [
          "Readable Text and Color Contrast",
          "The site is designed with readable typography and clear contrast. Optional text size and high contrast preferences are available.",
        ],
        [
          "Responsive Content",
          "Content and form layouts adapt to smaller screens and browser zoom.",
        ],
        ["Accessible Forms", "Form controls have visible labels and clear validation messages."],
        [
          "Accessibility Assistance",
          `For assistance, contact ${s.director} at ${s.phone} or ${s.email}. We welcome feedback about barriers you encounter.`,
        ],
      ]
    : [
        [
          "Introduction",
          "This draft privacy information describes the demonstration website. It requires client and legal review before public launch.",
        ],
        [
          "Information Entered Through Forms",
          "Names, contact details, messages, and employment information entered into prototype forms remain in temporary page memory. Do not enter real sensitive personal or medical information.",
        ],
        [
          "Prototype Data Handling",
          "The prototype does not transmit entered personal information to New Path Services or a production server. Demo submissions create synthetic records only. No real confirmation email is sent.",
        ],
        [
          "Employment Application Privacy",
          "Applicant entries, reference contacts, signatures, veteran status, conviction information, and salary information are not persisted. Social Security numbers are not collected. Salary history fields are disabled pending review.",
        ],
        [
          "Website Storage",
          "Browser storage contains only synthetic demonstration records, non-sensitive public website settings, accessibility preferences, and a demo browser session. You can reset demo records through the administrative settings.",
        ],
        [
          "External Links",
          "Phone, email, Google Maps, font hosting, and other external links may use separate services with their own policies.",
        ],
        ["Contact", `${s.name}. ${s.address}. ${s.phone}. ${s.email}.`],
      ];
  return (
    <>
      <PageHero
        title={accessibility ? "Accessibility" : "Privacy Policy"}
        description={
          accessibility
            ? "Our accessibility design intentions and commitment to inclusive digital access."
            : "Draft privacy information for the New Path Services demonstration website."
        }
      />
      <section className="section">
        <div className="container prose">
          <Notice>
            {accessibility
              ? "We target accessible design practices. This is not a claim of formal certification or verified WCAG compliance; a complete audit is required before launch."
              : "Draft — requires client review before public launch. This prototype is not a production service."}
          </Notice>
          {sections.map(([title, text]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </section>
          ))}
          <Button variant="outline" asChild>
            <Link to="/contact">
              Contact Our Team
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
export function NotFoundPage() {
  return (
    <div className="success-screen">
      <Compass />
      <div className="eyebrow justify-center">404 · A DIFFERENT PATH</div>
      <h1>Let’s Find the Right Path</h1>
      <p className="text-muted-foreground">
        The page you are looking for may have moved or is no longer available.
      </p>
      <div className="actions">
        <Button asChild>
          <Link to="/">Return to Homepage</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/services">Explore Our Services</Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link to="/contact">Contact Us</Link>
        </Button>
      </div>
    </div>
  );
}
