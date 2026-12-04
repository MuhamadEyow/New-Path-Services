import { Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Phone, Mail, MapPin, ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { categories, services } from "@/data/content";
import { useSettings } from "@/services/store";
import { mockApi } from "@/services/mock";
import { Notice, PageHero } from "@/components/site/common";
const phone = z
  .string()
  .refine(
    (value) =>
      value === "" || (/^[+()\d\s.-]{7,25}$/.test(value) && value.replace(/\D/g, "").length >= 7),
    "Please enter a valid phone number.",
  );
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.email("Please enter a valid email address."),
  phone,
  subject: z.string().min(1, "Please select a subject."),
  message: z.string().trim().min(10, "Please enter a message of at least 10 characters."),
  privacy: z.boolean().refine((value) => value, "Please acknowledge the privacy notice."),
});
export const inquirySchema = contactSchema
  .omit({ subject: true })
  .extend({
    phone: phone.refine((value) => Boolean(value), "Please enter your phone number."),
    service: z.string().min(1, "Please select a service."),
    method: z.enum(["Phone", "Email"]),
    inquiringFor: z.string().min(1, "Please choose who the inquiry is for."),
    message: z.string(),
  });
type FormData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  privacy: boolean;
  service: string;
  method: "Phone" | "Email";
  inquiringFor: string;
};
export function ContactInquiryPage({
  inquiry = false,
  selectedService = "",
}: {
  inquiry?: boolean;
  selectedService?: string;
}) {
  const s = useSettings();
  const [reference, setReference] = useState("");
  const [failure, setFailure] = useState("");
  const validSelected = [...categories, ...services].some((item) => item.slug === selectedService)
    ? selectedService
    : "";
  const schema = z
    .object({
      name: z.string(),
      email: z.string(),
      phone: z.string(),
      subject: z.string(),
      message: z.string(),
      privacy: z.boolean(),
      service: z.string(),
      method: z.enum(["Phone", "Email"]),
      inquiringFor: z.string(),
    })
    .superRefine((data, context) => {
      const result = (inquiry ? inquirySchema : contactSchema).safeParse(data);
      if (!result.success)
        result.error.issues.forEach((issue) =>
          context.addIssue({ code: "custom", path: issue.path, message: issue.message }),
        );
    });
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      privacy: false,
      service: validSelected,
      method: "Email",
      inquiringFor: "",
    },
  });
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;
  async function submit() {
    if (isSubmitting) return;
    setFailure("");
    try {
      const id = await mockApi.submit(inquiry ? "inquiries" : "messages");
      setReference(id);
      form.reset();
      toast.success(inquiry ? "Demo inquiry completed" : "Demo message completed");
    } catch {
      setFailure("The demonstration could not be completed. Please try again.");
    }
  }
  const input = (
    key: "name" | "email" | "phone" | "message",
    label: string,
    type = "text",
    required = true,
  ) => (
    <div className={`field ${key === "message" ? "wide" : ""}`}>
      <label htmlFor={`contact-${key}`}>
        {label}
        {required && <span className="text-deep-orange"> *</span>}
      </label>
      {key === "message" ? (
        <textarea
          id={`contact-${key}`}
          {...register(key)}
          aria-invalid={Boolean(errors[key])}
          aria-describedby={errors[key] ? `error-${key}` : undefined}
        />
      ) : (
        <input
          id={`contact-${key}`}
          type={type}
          {...register(key)}
          aria-invalid={Boolean(errors[key])}
          aria-describedby={errors[key] ? `error-${key}` : undefined}
        />
      )}{" "}
      {errors[key] && (
        <span id={`error-${key}`} role="alert" className="field-error">
          {errors[key]?.message}
        </span>
      )}
    </div>
  );
  return (
    <>
      <PageHero
        title={inquiry ? "Let Us Help You Find a New Path" : "Contact New Path Services"}
        label={inquiry ? "GET SUPPORT" : "LET’S CONNECT"}
        description={
          inquiry
            ? "Tell us which support you are interested in exploring for yourself, your family, or someone you support."
            : "Every new path begins with a conversation. We look forward to connecting with you."
        }
      />
      <section className="section">
        <div className="container split items-start">
          <div className="contact-info">
            <h2>{inquiry ? "Your Voice Matters" : "Let’s Start a Conversation"}</h2>
            <p className="text-muted-foreground mt-4">{s.name}</p>
            <p className="text-sm">
              {s.director}
              <br />
              <span className="text-muted-foreground">Executive Director</span>
            </p>
            <div className="contact-row">
              <div className="icon-tile">
                <Phone />
              </div>
              <div>
                <small>CALL US</small>
                <a href={`tel:${s.phone}`}>{s.phone}</a>
              </div>
            </div>
            <div className="contact-row">
              <div className="icon-tile">
                <Mail />
              </div>
              <div>
                <small>EMAIL US</small>
                <a href={`mailto:${s.email}`}>{s.email}</a>
              </div>
            </div>
            <div className="contact-row">
              <div className="icon-tile">
                <MapPin />
              </div>
              <div>
                <small>OUR LOCATION</small>
                <address>{s.address}</address>
              </div>
            </div>
            <div className="actions">
              <Button variant="outline" asChild>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin />
                  Get Directions
                  <ArrowRight />
                </a>
              </Button>
            </div>
            <div className="mt-8">
              <Notice>
                {inquiry
                  ? "This demo does not transmit requests and is not an emergency contact service. Please do not include sensitive medical or personal information."
                  : "This demo does not send real emails. Your entries are temporary and are not saved to browser storage."}
              </Notice>
            </div>
          </div>
          <div className="form-panel">
            {reference ? (
              <div className="text-center py-8" role="status">
                <CheckCircle2 className="size-14 text-success mx-auto mb-5" />
                <h2>{inquiry ? "Demo Inquiry Completed" : "Demo Message Completed"}</h2>
                <p className="text-muted-foreground">
                  Nothing has been transmitted to New Path Services. To reach the company, please
                  call or email directly.
                </p>
                <div className="reference">{reference}</div>
                <Button asChild>
                  <Link to="/">
                    Return to Home
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(submit)} noValidate>
                <h2>{inquiry ? "Service Inquiry" : "Send Us a Message"}</h2>
                <div className="form-grid">
                  {input("name", "Full Name")}
                  {input("email", "Email Address", "email")}
                  {input(
                    "phone",
                    inquiry ? "Phone Number" : "Phone Number (Optional)",
                    "tel",
                    inquiry,
                  )}
                  {inquiry ? (
                    <>
                      <div className="field">
                        <label htmlFor="method">Preferred Contact Method *</label>
                        <select id="method" {...register("method")}>
                          <option>Email</option>
                          <option>Phone</option>
                        </select>
                      </div>
                      <div className="field">
                        <label htmlFor="inquiringFor">Inquiring For *</label>
                        <select
                          id="inquiringFor"
                          {...register("inquiringFor")}
                          aria-invalid={Boolean(errors.inquiringFor)}
                        >
                          <option value="">Select an option</option>
                          {["Myself", "Family Member", "Someone I Support", "Other"].map((v) => (
                            <option key={v}>{v}</option>
                          ))}
                        </select>
                        {errors.inquiringFor && (
                          <span role="alert" className="field-error">
                            {errors.inquiringFor.message}
                          </span>
                        )}
                      </div>
                      <div className="field wide">
                        <label htmlFor="service">Service of Interest *</label>
                        <select
                          id="service"
                          {...register("service")}
                          aria-invalid={Boolean(errors.service)}
                        >
                          <option value="">Select a service</option>
                          {categories.map((item) => (
                            <option key={item.slug} value={item.slug}>
                              {item.name}
                            </option>
                          ))}
                          <optgroup label="Individual 245D Services">
                            {services.map((item) => (
                              <option key={item.slug} value={item.slug}>
                                {item.name}
                              </option>
                            ))}
                          </optgroup>
                          <option value="not-sure">Not Sure — Help Me Explore</option>
                        </select>
                        {errors.service && (
                          <span className="field-error" role="alert">
                            {errors.service.message}
                          </span>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="field">
                      <label htmlFor="subject">Subject *</label>
                      <select
                        id="subject"
                        {...register("subject")}
                        aria-invalid={Boolean(errors.subject)}
                      >
                        <option value="">Select a subject</option>
                        {[
                          "General Inquiry",
                          "Waivered Case Management",
                          "245D Waivered Services",
                          "Family Group Decision Making Facilitation",
                          "Employment Inquiry",
                          "Other",
                        ].map((v) => (
                          <option key={v}>{v}</option>
                        ))}
                      </select>
                      {errors.subject && (
                        <span role="alert" className="field-error">
                          {errors.subject.message}
                        </span>
                      )}
                    </div>
                  )}
                  {input(
                    "message",
                    inquiry ? "Additional Message (Optional)" : "Message",
                    "text",
                    !inquiry,
                  )}
                  <div className="wide">
                    <label className="check-field">
                      <input type="checkbox" {...register("privacy")} />{" "}
                      <span>
                        I acknowledge the{" "}
                        <Link to="/privacy-policy" className="text-deep-orange underline">
                          privacy notice
                        </Link>{" "}
                        and understand this demo does not send my information to the company.
                      </span>
                    </label>
                    {errors.privacy && (
                      <span className="field-error" role="alert">
                        {errors.privacy.message}
                      </span>
                    )}
                  </div>
                  {failure && (
                    <p className="field-error wide" role="alert">
                      {failure}
                    </p>
                  )}
                  <Button className="wide" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <LoaderCircle className="animate-spin" />
                        Completing Demo…
                      </>
                    ) : (
                      <>
                        {inquiry ? "Submit Demo Inquiry" : "Submit Message"}
                        <ArrowRight />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
