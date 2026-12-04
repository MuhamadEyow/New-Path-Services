import { Link, useNavigate, useBlocker } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, LoaderCircle, Pencil } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHero, Notice } from "@/components/site/common";
import { ConfirmDialog } from "@/components/site/confirm";
import {
  applicationConfig,
  applicantFields,
  educationFields,
  educationNames,
  employmentFields,
  referenceFields,
  signatureFields,
  steps,
  validateApplication,
  canSubmitApplication,
  type ApplicationField,
  type ApplicationData,
} from "@/data/application";
import { disclaimer } from "@/data/content";
import { mockApi } from "@/services/mock";
export function EmploymentApplication() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<ApplicationData>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState("");
  const done = useRef(false);
  const navigate = useNavigate();
  const panel = useRef<HTMLDivElement>(null);
  const dirty = Object.keys(data).length > 0;
  const blocker = useBlocker({
    shouldBlockFn: () => dirty && !done.current,
    enableBeforeUnload: dirty && !done.current,
    withResolver: true,
  });
  useEffect(() => {
    panel.current?.focus();
  }, [step]);
  function set(key: string, value: string) {
    setData((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      const next = { ...previous };
      delete next[key];
      return next;
    });
  }
  function fields(items: ApplicationField[]) {
    return (
      <div className="form-grid">
        {items.map((field) => {
          const id = `app-${field.key.replaceAll(".", "-")}`;
          return (
            <div key={field.key} className={`field ${field.wide ? "wide" : ""}`}>
              <label htmlFor={id}>
                {field.label}
                {field.required && <span className="text-deep-orange"> *</span>}
              </label>
              {field.options ? (
                <select
                  id={id}
                  value={data[field.key] ?? ""}
                  onChange={(e) => set(field.key, e.target.value)}
                  aria-invalid={Boolean(errors[field.key])}
                >
                  <option value="">Select an answer</option>
                  {field.options.map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              ) : field.type === "textarea" ? (
                <textarea
                  id={id}
                  value={data[field.key] ?? ""}
                  onChange={(e) => set(field.key, e.target.value)}
                  aria-invalid={Boolean(errors[field.key])}
                />
              ) : (
                <input
                  id={id}
                  type={field.type ?? "text"}
                  disabled={field.disabled}
                  placeholder={
                    field.key === "ssn"
                      ? "Sensitive identity information is not collected in this prototype"
                      : field.disabled
                        ? "Disabled pending legal review"
                        : ""
                  }
                  value={data[field.key] ?? ""}
                  onChange={(e) => set(field.key, e.target.value)}
                  min={field.type === "number" ? 0 : undefined}
                  aria-invalid={Boolean(errors[field.key])}
                  aria-describedby={errors[field.key] ? `${id}-error` : undefined}
                />
              )}{" "}
              {errors[field.key] && (
                <span className="field-error" role="alert" id={`${id}-error`}>
                  {errors[field.key]}
                </span>
              )}
            </div>
          );
        })}
      </div>
    );
  }
  function next() {
    const result = validateApplication(data, step);
    setErrors(result);
    if (Object.keys(result).length) {
      setFailure("Please complete the highlighted fields before continuing.");
      panel.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    setFailure("");
    setStep(Math.min(5, step + 1));
  }
  async function submit() {
    if (busy || !canSubmitApplication(data)) return;
    const result = validateApplication(data);
    setErrors(result);
    if (Object.keys(result).length) {
      setFailure("Some information is incomplete. Use Edit to review the highlighted sections.");
      return;
    }
    setBusy(true);
    setFailure("");
    try {
      const reference = await mockApi.submit("applications");
      done.current = true;
      setData({});
      toast.success("Demo application completed");
      await navigate({ to: "/application-success", search: { reference } });
    } catch {
      setFailure("The demo could not be completed. Please try again.");
      setBusy(false);
    }
  }
  const yesNo = (key: string, label: string) =>
    fields([{ key, label, options: ["Yes", "No"], wide: true }]);
  return (
    <>
      <PageHero
        title="Employment Application"
        label="CREATE A MEANINGFUL DIFFERENCE"
        description="A general employment application for New Path Services, LLC."
      />
      <section className="section">
        <div className="container application-wrap">
          <Notice>
            This application is a prototype and is not transmitted to the company. Use fictional
            information only. Your entries stay in temporary memory and are lost when you leave or
            refresh.
          </Notice>
          <div className="step-progress" aria-label="Application progress">
            {steps.map((name, index) => (
              <div
                className={`step-dot ${step === index ? "current" : ""}`}
                key={name}
                aria-current={step === index ? "step" : undefined}
              >
                <span>{step > index ? <CheckCircle2 size={16} /> : index + 1}</span>
                <div className="step-label">
                  {
                    ["Applicant", "Education", "References", "Employment", "Signature", "Review"][
                      index
                    ]
                  }
                </div>
              </div>
            ))}
          </div>
          <div className="progress-track">
            <progress value={step} max={5} aria-label="Application completion" />
          </div>
          <div className="step-meta">
            <span>Step {step + 1} of 6</span>
            <span>{Math.round((step / 5) * 100)}% complete</span>
          </div>
          <div className="form-panel" ref={panel} tabIndex={-1}>
            <h2>{steps[step]}</h2>
            {step === 0 && (
              <>
                {fields(applicantFields)}
                <div className="form-section">
                  <Notice>
                    Citizenship, veteran, and conviction questions reflect the original document and
                    are subject to client and legal approval. Do not enter real sensitive
                    information in this demo.
                  </Notice>
                  <div className="form-stack">
                    {applicationConfig.showCitizenship && (
                      <>
                        {yesNo("citizen", "Are you a citizen of the United States?")}
                        {data["citizen"] === "No" &&
                          yesNo("authorized", "Are you authorized to work in the U.S.?")}
                      </>
                    )}
                    {applicationConfig.showPreviousCompany && (
                      <>
                        {yesNo("previousCompany", "Have you ever worked for this company?")}
                        {data["previousCompany"] === "Yes" &&
                          fields([
                            {
                              key: "previousWhen",
                              label: "If yes, when?",
                              required: true,
                              wide: true,
                            },
                          ])}
                      </>
                    )}
                    {applicationConfig.showVeteran && (
                      <>
                        {yesNo("veteran", "Are you a Veteran?")}
                        {data["veteran"] === "Yes" &&
                          fields([
                            {
                              key: "veteranWhen",
                              label: "If yes, when and where?",
                              required: true,
                              wide: true,
                            },
                          ])}
                      </>
                    )}
                    {applicationConfig.showFelony && (
                      <>
                        {yesNo("felony", "Have you ever been convicted of a felony?")}
                        {data["felony"] === "Yes" &&
                          fields([
                            {
                              key: "felonyExplanation",
                              label: "If yes, explain.",
                              type: "textarea",
                              required: true,
                              wide: true,
                            },
                          ])}
                      </>
                    )}
                  </div>
                </div>
              </>
            )}
            {step === 1 &&
              educationNames.map((name, i) => (
                <section className="form-section" key={name}>
                  <h3>{name}</h3>
                  <label className="check-field mb-5">
                    <input
                      type="checkbox"
                      checked={data[`edu${i}.na`] === "yes"}
                      onChange={(e) => set(`edu${i}.na`, e.target.checked ? "yes" : "")}
                    />
                    Not Applicable
                  </label>
                  {data[`edu${i}.na`] !== "yes" && fields(educationFields(i))}
                </section>
              ))}
            {step === 2 &&
              Array.from({ length: applicationConfig.referenceCount }, (_, i) => (
                <section className="form-section" key={i}>
                  <h3>Reference {i + 1}</h3>
                  {fields(referenceFields(i))}
                </section>
              ))}
            {step === 3 && (
              <>
                <Notice>
                  Starting and ending salary fields are disabled pending legal review.
                </Notice>
                {Array.from({ length: applicationConfig.employmentCount }, (_, i) => (
                  <details className="form-section" open key={i}>
                    <summary className="font-semibold mb-5 cursor-pointer">
                      Previous Employment {i + 1}
                    </summary>
                    <label className="check-field mb-5">
                      <input
                        type="checkbox"
                        checked={data[`job${i}.na`] === "yes"}
                        onChange={(e) => set(`job${i}.na`, e.target.checked ? "yes" : "")}
                      />
                      Not Applicable
                    </label>
                    {data[`job${i}.na`] !== "yes" && fields(employmentFields(i))}
                  </details>
                ))}
              </>
            )}
            {step === 4 && (
              <>
                <p className="whitespace-pre-line text-muted-foreground">{disclaimer}</p>
                <label className="check-field my-6">
                  <input
                    type="checkbox"
                    checked={data["agreement"] === "yes"}
                    onChange={(e) => set("agreement", e.target.checked ? "yes" : "")}
                  />
                  I agree to the disclaimer above. *
                </label>
                {errors["agreement"] && (
                  <p className="field-error" role="alert">
                    {errors["agreement"]}
                  </p>
                )}
                {fields(signatureFields)}
                <p className="text-xs text-muted-foreground mt-5">
                  The typed signature is for demonstration purposes only.
                </p>
              </>
            )}
            {step === 5 && (
              <>
                <Notice>
                  Review your demonstration application. No personal entries will be saved or
                  transmitted; only an unrelated synthetic record is created for the demo dashboard.
                </Notice>
                {steps.slice(0, 5).map((name, i) => (
                  <section className="review-section" key={name}>
                    <div className="review-title">
                      <h3>{name}</h3>
                      <Button
                        variant="ghost"
                        onClick={() => {
                          setStep(i);
                          setFailure("");
                        }}
                      >
                        <Pencil />
                        Edit
                      </Button>
                    </div>
                    <dl className="review-values">
                      {Object.entries(data)
                        .filter(([key]) =>
                          i === 0
                            ? !/^(edu|ref|job|agreement|signature)/.test(key)
                            : i === 1
                              ? key.startsWith("edu")
                              : i === 2
                                ? key.startsWith("ref")
                                : i === 3
                                  ? key.startsWith("job")
                                  : key === "agreement" || key.startsWith("signature"),
                        )
                        .map(([key, value]) => (
                          <div key={key}>
                            <dt>{key.replaceAll(".", " · ").replace(/([A-Z])/g, " $1")}</dt>
                            <dd>{value || "Not provided"}</dd>
                          </div>
                        ))}
                    </dl>
                  </section>
                ))}
              </>
            )}
            {failure && (
              <p role="alert" className="field-error mt-6">
                {failure}
              </p>
            )}
            <div className="application-actions">
              <Button
                variant="outline"
                disabled={step === 0 || busy}
                onClick={() => {
                  setStep(step - 1);
                  setFailure("");
                }}
              >
                <ArrowLeft />
                Previous
              </Button>
              {step < 5 ? (
                <Button onClick={next}>
                  {step === 4 ? "Review Application" : "Next"}
                  <ArrowRight />
                </Button>
              ) : (
                <Button disabled={busy || !canSubmitApplication(data)} onClick={submit}>
                  {busy ? (
                    <>
                      <LoaderCircle className="animate-spin" />
                      Completing Demo…
                    </>
                  ) : (
                    <>
                      Submit Application
                      <ArrowRight />
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
      <ConfirmDialog
        open={blocker.status === "blocked"}
        onCancel={() => blocker.reset?.()}
        onConfirm={() => blocker.proceed?.()}
        title="Leave this application?"
        description="Your incomplete entries are temporary and will be lost. You can cancel to continue your application."
        confirmLabel="Leave Application"
      />
    </>
  );
}
export function ApplicationSuccess({ reference }: { reference: string }) {
  return (
    <section className="success-screen">
      <CheckCircle2 />
      <h1>Demo Application Completed</h1>
      <p className="text-muted-foreground">
        Your demonstration application is complete. It has not been transmitted to New Path
        Services, and no real confirmation email has been sent.
      </p>
      {reference && <div className="reference">Demo reference: {reference}</div>}
      <div className="actions">
        <Button asChild>
          <Link to="/">
            Return to Homepage
            <ArrowRight />
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/services">Explore Our Services</Link>
        </Button>
      </div>
      <p className="text-sm mt-8">
        For a real application, contact{" "}
        <a className="text-deep-orange" href="tel:6514031320">
          651-403-1320
        </a>{" "}
        or{" "}
        <a className="text-deep-orange break-all" href="mailto:Sheyhan.gelle@newpathservice.com">
          Sheyhan.gelle@newpathservice.com
        </a>
        .
      </p>
    </section>
  );
}
