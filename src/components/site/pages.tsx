import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  HeartHandshake,
  Users,
  Fingerprint,
  Sprout,
  Search,
  Download,
  Mail,
  Phone,
  MapPin,
  Check,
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
        <img
          className="hero-image"
          src={images.hero}
          alt="A wheelchair user and a support professional sharing a conversation over a notebook"
          fetchPriority="high"
        />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow">WELCOME TO NEW PATH SERVICES</div>
            {s.heading === "Empowering Individuals. Creating New Paths." ? (
              <h1>
                Empowering
                <br />
                Individuals.
                <br />
                Creating <span>New Paths.</span>
              </h1>
            ) : (
              <h1>{s.heading}</h1>
            )}
            <p className="hero-tagline">{s.tagline}</p>
            <p className="hero-description">{s.description}</p>
            <div className="actions">
              <SupportButton />
              <Button variant="outline" asChild>
                <Link to="/services">
                  Explore Our Services
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
          <div className="hero-caption">
            <HeartHandshake />
            <div>
              <strong>Person-Centered Support</strong>
              <small>Respect. Choice. Independence.</small>
            </div>
          </div>
        </div>
      </section>
      <section className="principles">
        <div className="container">
          {[
            { icon: HeartHandshake, text: "Person-Centered Care" },
            { icon: Users, text: "Cultural Humility" },
            { icon: Fingerprint, text: "Individual Choice" },
            { icon: Sprout, text: "Dignity & Independence" },
          ].map((item) => (
            <div className="principle" key={item.text}>
              <item.icon />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div className="about-photo-wrap">
            <img
              className="photo"
              src={images.family}
              alt="A diverse group sharing ideas in a welcoming community space"
              loading="lazy"
            />
            <div className="photo-note">
              Every person has a voice.
              <br />
              Every path is personal.
            </div>
          </div>
          <div>
            <SectionHeading label="WHO WE ARE" title="A New Path Toward an Empowered Life" />
            <p className="mt-6 text-muted-foreground text-sm leading-7">{s.about}</p>
            <CheckList items={pride} />
            <Button variant="outline" asChild>
              <Link to="/about">
                Learn More About Us
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section white-band">
        <div className="container">
          <div className="section-header">
            <SectionHeading
              label="OUR SERVICES"
              title="Support Designed Around You"
              text="Explore our person-centered services designed to promote dignity, independence, individual choice, and meaningful participation in the community."
            />
            <Link className="text-link" to="/services">
              Explore All Services
              <ArrowRight />
            </Link>
          </div>
          <CategoryCards />
        </div>
      </section>
      <MissionVision />
      <section className="section">
        <div className="container">
          <div className="section-header">
            <SectionHeading
              label="ROOTED IN RESPECT"
              title="The Values That Guide Everything We Do"
            />
          </div>
          <Values />
        </div>
      </section>
      <section className="section soft-band">
        <div className="container split">
          <div>
            <SectionHeading
              label="WHAT WE BELIEVE"
              title="A Voice. A Choice. A Life of Possibility."
            />
            <CheckList items={beliefs} />
            <SupportButton />
          </div>
          <img
            className="photo"
            src={images.community}
            alt="A support professional and an adult walking together outside a community library"
            loading="lazy"
          />
        </div>
      </section>
      <section className="section white-band">
        <div className="container">
          <div className="section-header">
            <SectionHeading
              label="EVERYDAY INDEPENDENCE"
              title="Explore Our 245D Services"
              text="Individualized support for the things that matter in your life."
            />
            <Button variant="outline" asChild>
              <Link to="/services/245d-waivered-services">
                View All 14 Services
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="three-grid">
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
                  {item.name}
                  <ArrowRight />
                </Link>
              ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <img
            className="photo"
            src={images.family}
            alt="People collaborating in a supportive community setting"
            loading="lazy"
          />
          <div>
            <SectionHeading
              label="JOIN OUR PURPOSE"
              title="Make a Meaningful Difference"
              text="Interested in supporting individuals to live empowered and determined lives? Explore opportunities to become part of New Path Services, LLC."
            />
            <div className="actions">
              <Button asChild>
                <Link to="/careers">
                  Explore Careers
                  <ArrowRight />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/careers/apply">Apply Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
export function AboutPage() {
  const s = useSettings();
  return (
    <>
      <PageHero
        title="About New Path Services"
        description="Respecting individual choice. Recognizing personal strengths. Creating new paths together."
      />
      <section className="section">
        <div className="container split">
          <img
            className="photo"
            src={images.family}
            alt="A diverse group connecting and sharing their perspectives"
          />
          <div>
            <SectionHeading label="OUR STORY" title="A New Path Toward an Empowered Life" />
            <p className="mt-6 text-muted-foreground">{s.about}</p>
            <h3 className="mt-8">What We Take Pride In</h3>
            <CheckList items={pride} />
          </div>
        </div>
      </section>
      <MissionVision />
      <section className="section">
        <div className="container">
          <div className="section-header">
            <SectionHeading label="OUR VALUES" title="The Values That Guide Us" />
          </div>
          <Values />
        </div>
      </section>
      <section className="section soft-band">
        <div className="container split">
          <div>
            <SectionHeading label="OUR BELIEFS" title="Every Person Has a Voice" />
            <CheckList items={beliefs} />
          </div>
          <div>
            <div className="eyebrow">LEADERSHIP</div>
            <div className="flex items-center gap-5 mb-6">
              <div className="initials-avatar">SG</div>
              <div>
                <h3>{s.director}</h3>
                <p className="text-muted-foreground text-sm mt-1 mb-0">Executive Director</p>
              </div>
            </div>
            <a className="text-link" href={`tel:${s.phone}`}>
              <Phone />
              {s.phone}
            </a>
            <br />
            <a className="text-link mt-3 break-all" href={`mailto:${s.email}`}>
              <Mail />
              {s.email}
            </a>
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
        title="Support Designed Around You"
        label="OUR SERVICES"
        description="Person-centered services that recognize your strengths, respect your choices, and support meaningful community living."
      />
      <section className="section white-band">
        <div className="container">
          <div className="section-header">
            <SectionHeading
              label="THREE PATHS. ONE PURPOSE."
              title="Our Services"
              text="Explore the support that is right for you, your family, or someone you support."
            />
          </div>
          <CategoryCards />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-header">
            <SectionHeading
              label="245D WAIVERED SERVICES"
              title="Individualized Support for Everyday Life"
            />
            <Link className="text-link" to="/services/245d-waivered-services">
              Search All 14 Services
              <ArrowRight />
            </Link>
          </div>
          <ServiceCards />
        </div>
      </section>
      <section className="section soft-band">
        <div className="container split">
          <SectionHeading
            label="OUR APPROACH"
            title="Your Strengths. Your Choices. Your Path."
            text="The services and supports developed are unique to each individual, guided by their interests, concerns, and team of choice."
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
        description="Explore individualized supports for independence, personal goals, and meaningful community living."
        crumbs={["Our Services"]}
      />
      <section className="section">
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
            ? "Collaborative, family-centered planning that respects every family’s unique strengths."
            : "Recognizing individual strengths, respecting choices, and supporting a meaningful life on your terms."
        }
      />
      <section className="section">
        <div className="container content-sidebar">
          <div>
            <img
              className="photo mb-8"
              src={fgdm ? images.fgdm : images.caseManagement}
              alt={
                fgdm
                  ? "A family and facilitator meeting around a table"
                  : "A case manager and an adult reviewing a support plan together"
              }
            />
            <div className="prose">
              <h2>{fgdm ? "Bringing Families Together" : "A Person-Centered Approach"}</h2>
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
      <ContactCTA />
    </>
  );
}
export function IndividualServicePage({ slug }: { slug: string }) {
  const service = services.find((item) => item.slug === slug);
  if (!service) return <NotFoundPage />;
  return (
    <>
      <PageHero
        title={service.name}
        crumbs={["Our Services", "245D Waivered Services"]}
        description={service.description}
      />
      <section className="section">
        <div className="container content-sidebar">
          <div>
            <div className="service-detail-icon">
              <service.icon />
            </div>
            <div className="prose">
              <h2>Support Centered on You</h2>
              <p>{service.description}</p>
              <h2>A Person-Centered Approach</h2>
              <p>
                We recognize that every individual has unique strengths, interests, and preferences.
                Our approach values your voice, respects your choices, and supports meaningful
                participation in your life and community.
              </p>
              <CheckList
                items={[
                  "Your individual strengths and goals.",
                  "Your choices and team of support.",
                  "Your dignity and independence.",
                ]}
              />
              <div className="actions">
                <SupportButton service={service.slug} />
                <Button variant="outline" asChild>
                  <Link to="/services/245d-waivered-services">Back to All Services</Link>
                </Button>
              </div>
            </div>
            <h2 className="mt-14 mb-7 text-2xl">Related Services</h2>
            <ServiceCards items={services.filter((item) => item.slug !== slug).slice(0, 3)} />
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
        title="Make a Difference. Help Create New Paths."
        label="CAREERS AT NEW PATH SERVICES"
        description="Bring your commitment to dignity, cultural humility, and individual choice to meaningful work."
      />
      <section className="section">
        <div className="container split">
          <img
            className="photo"
            src={images.community}
            alt="A support professional and an adult walking together in the community"
          />
          <div>
            <SectionHeading
              label="WORK WITH PURPOSE"
              title="Careers at New Path Services"
              text="Interested in supporting individuals to live empowered and determined lives? We welcome general employment applications from people who share our person-centered values."
            />
            <CheckList
              items={[
                "Respect for individuality.",
                "Cultural humility.",
                "Empowering others and encouraging independence.",
                "Honoring basic human dignity.",
              ]}
            />
          </div>
        </div>
      </section>
      <section className="section white-band">
        <div className="container">
          <div className="section-header">
            <SectionHeading
              label="OUR ORGANIZATIONAL VALUES"
              title="Meaningful Work Begins with Respect"
            />
          </div>
          <Values />
        </div>
      </section>
      <section className="section soft-band">
        <div className="container split">
          <div>
            <SectionHeading
              label="TAKE THE NEXT STEP"
              title="Employment Application"
              text="Complete a general employment application online or download our original application form. No specific current openings are listed."
            />
            <Notice>
              The online application is a demonstration only and is not transmitted to the company.
              Contact our team about submitting an actual application.
            </Notice>
          </div>
          <div className="form-stack">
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
      <ContactCTA />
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
