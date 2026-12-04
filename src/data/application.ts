import { z } from "zod";
export interface ApplicationField {
  key: string;
  label: string;
  type?: string;
  required?: boolean;
  wide?: boolean;
  options?: string[];
  disabled?: boolean;
}
export const applicationConfig = {
  sensitiveQuestionsPendingLegalApproval: true,
  showCitizenship: true,
  showPreviousCompany: true,
  showVeteran: true,
  showFelony: true,
  collectSSN: false,
  salaryHistoryEnabled: false,
  referenceCount: 3,
  employmentCount: 3,
};
export const steps = [
  "Applicant Information",
  "Education",
  "Professional References",
  "Previous Employment",
  "Disclaimer and Signature",
  "Review and Submit",
];
export const applicantFields: ApplicationField[] = [
  { key: "firstName", label: "First Name", required: true },
  { key: "middle", label: "Middle Initial" },
  { key: "lastName", label: "Last Name", required: true },
  { key: "applicationDate", label: "Application Date", type: "date", required: true },
  { key: "street", label: "Street Address", required: true },
  { key: "unit", label: "Apartment/Unit Number" },
  { key: "city", label: "City", required: true },
  { key: "state", label: "State", required: true },
  { key: "zip", label: "ZIP Code", required: true },
  { key: "phone", label: "Phone Number", type: "tel", required: true },
  { key: "email", label: "Email Address", type: "email", required: true },
  { key: "available", label: "Date Available", type: "date", required: true },
  { key: "salary", label: "Desired Salary in USD", type: "number" },
  { key: "position", label: "Position Applied For", required: true },
  { key: "ssn", label: "Social Security Number", disabled: true, wide: true },
];
export const educationNames = ["High School", "College", "Other Education"];
export function educationFields(i: number): ApplicationField[] {
  return [
    { key: `edu${i}.name`, label: i === 0 ? "School Name" : "Institution Name" },
    { key: `edu${i}.address`, label: "Address" },
    { key: `edu${i}.from`, label: "From Date", type: "date" },
    { key: `edu${i}.to`, label: "To Date", type: "date" },
    { key: `edu${i}.graduate`, label: "Did You Graduate?", options: ["Yes", "No"] },
    { key: `edu${i}.degree`, label: i === 0 ? "Diploma" : "Degree" },
  ];
}
export function referenceFields(i: number): ApplicationField[] {
  return [
    { key: `ref${i}.name`, label: "Full Name", required: true },
    { key: `ref${i}.relationship`, label: "Relationship", required: true },
    { key: `ref${i}.company`, label: "Company", required: true },
    { key: `ref${i}.phone`, label: "Phone Number", type: "tel", required: true },
    { key: `ref${i}.address`, label: "Address", required: true, wide: true },
  ];
}
export function employmentFields(i: number): ApplicationField[] {
  return [
    { key: `job${i}.name`, label: "Company Name" },
    { key: `job${i}.phone`, label: "Phone Number", type: "tel" },
    { key: `job${i}.address`, label: "Company Address" },
    { key: `job${i}.supervisor`, label: "Supervisor Name" },
    { key: `job${i}.title`, label: "Job Title" },
    {
      key: `job${i}.startingSalary`,
      label: "Starting Salary — pending legal review",
      disabled: !applicationConfig.salaryHistoryEnabled,
      type: "number",
    },
    {
      key: `job${i}.endingSalary`,
      label: "Ending Salary — pending legal review",
      disabled: !applicationConfig.salaryHistoryEnabled,
      type: "number",
    },
    { key: `job${i}.responsibilities`, label: "Responsibilities", type: "textarea", wide: true },
    { key: `job${i}.from`, label: "From Date", type: "date" },
    { key: `job${i}.to`, label: "To Date", type: "date" },
    { key: `job${i}.reason`, label: "Reason for Leaving", wide: true },
    {
      key: `job${i}.contact`,
      label: "May we contact your previous supervisor for a reference?",
      options: ["Yes", "No"],
      wide: true,
    },
  ];
}
export const signatureFields: ApplicationField[] = [
  { key: "signature", label: "Typed Signature", required: true },
  { key: "signatureDate", label: "Signature Date", type: "date", required: true },
];
export type ApplicationData = Record<string, string>;
export function isValidDateRange(from: string, to: string) {
  return !from || !to || to >= from;
}
export function canSubmitApplication(data: ApplicationData) {
  return (
    data["agreement"] === "yes" &&
    Boolean(data["signature"]?.trim()) &&
    Boolean(data["signatureDate"])
  );
}
export function validateApplication(data: ApplicationData, step?: number): Record<string, string> {
  const errors: Record<string, string> = {};
  const required = (fields: ApplicationField[]) =>
    fields.forEach((field) => {
      if (field.required && !data[field.key]?.trim()) errors[field.key] = "This field is required.";
    });
  if (step === undefined || step === 0) {
    required(applicantFields);
    if (data["email"] && !z.email().safeParse(data["email"]).success)
      errors["email"] = "Please enter a valid email address.";
    if (data["phone"] && data["phone"].replace(/\D/g, "").length < 7)
      errors["phone"] = "Please enter a valid phone number.";
    if (data["zip"] && !/^\d{5}(-\d{4})?$/.test(data["zip"]))
      errors["zip"] = "Enter a valid U.S. ZIP code.";
    if (data["salary"] && Number(data["salary"]) < 0)
      errors["salary"] = "Salary cannot be negative.";
    if (data["citizen"] === "No" && !data["authorized"])
      errors["authorized"] = "Please select an answer.";
    if (data["previousCompany"] === "Yes" && !data["previousWhen"]?.trim())
      errors["previousWhen"] = "Please enter the relevant dates.";
    if (data["veteran"] === "Yes" && !data["veteranWhen"]?.trim())
      errors["veteranWhen"] = "Please enter when and where.";
    if (data["felony"] === "Yes" && !data["felonyExplanation"]?.trim())
      errors["felonyExplanation"] = "Please enter an explanation.";
  }
  if (step === undefined || step === 1)
    for (let i = 0; i < 3; i++) {
      if (data[`edu${i}.na`] === "yes") continue;
      if (!isValidDateRange(data[`edu${i}.from`] ?? "", data[`edu${i}.to`] ?? ""))
        errors[`edu${i}.to`] = "End date cannot precede start date.";
    }
  if (step === undefined || step === 2)
    for (let i = 0; i < applicationConfig.referenceCount; i++) {
      required(referenceFields(i));
      if (data[`ref${i}.phone`] && (data[`ref${i}.phone`] ?? "").replace(/\D/g, "").length < 7)
        errors[`ref${i}.phone`] = "Please enter a valid phone number.";
    }
  if (step === undefined || step === 3)
    for (let i = 0; i < applicationConfig.employmentCount; i++) {
      if (data[`job${i}.na`] === "yes") continue;
      if (!isValidDateRange(data[`job${i}.from`] ?? "", data[`job${i}.to`] ?? ""))
        errors[`job${i}.to`] = "End date cannot precede start date.";
      if (data[`job${i}.phone`] && (data[`job${i}.phone`] ?? "").replace(/\D/g, "").length < 7)
        errors[`job${i}.phone`] = "Please enter a valid phone number.";
    }
  if (step === undefined || step === 4) {
    required(signatureFields);
    if (data["agreement"] !== "yes") errors["agreement"] = "Please accept the disclaimer.";
  }
  return errors;
}
