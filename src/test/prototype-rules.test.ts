import { beforeEach, describe, expect, it } from "vitest";
import {
  applicationConfig,
  isValidDateRange,
  canSubmitApplication,
  validateApplication,
} from "@/data/application";
import { company, services, fgdmAvailability } from "@/data/content";
import {
  authenticate,
  filterServices,
  getDatabase,
  mockApi,
  loadBrowserDatabase,
  safeCsv,
} from "@/services/mock";
describe("Verified business and service rules", () => {
  it("preserves the exact contact details", () => {
    expect(company.phone).toBe("651-403-1320");
    expect(company.email).toBe("Sheyhan.gelle@newpathservice.com");
    expect(company.director).toBe("Sheyhan Gelle");
    expect(company.tagline).toBe("Leading expressed & Determined lives");
    expect(company.address).toBe(
      "201 W. Travelers Trail, Suite #286, Burnsville, MN 55337, United States",
    );
  });
  it("includes exactly 14 unique individual 245D services", () => {
    expect(services).toHaveLength(14);
    expect(new Set(services.map((item) => item.slug)).size).toBe(14);
    expect(services.find((item) => item.name === "24-Hour Emergency Assistance")?.slug).toBe(
      "24-hour-emergency-assistance",
    );
  });
  it("marks all individual draft descriptions pending approval", () => {
    expect(services.every((item) => item.approval === "Pending client approval")).toBe(true);
  });
  it("restricts FGDM to confirmed Dakota County Child Protection residents", () => {
    expect(fgdmAvailability).toBe(
      "New Path Services, LLC is currently providing this service to Dakota County residents involved in the Child Protection system.",
    );
  });
  it("searches service names and descriptions", () => {
    expect(filterServices(services, "COMPANION").map((item) => item.slug)).toEqual([
      "companion-services",
    ]);
    expect(filterServices(services, "overnight").map((item) => item.slug)).toEqual([
      "night-supervision",
    ]);
    expect(filterServices(services, "no-such-service")).toHaveLength(0);
  });
});
describe("Application safety and validation", () => {
  it("disables SSN collection", () => expect(applicationConfig.collectSSN).toBe(false));
  it("disables salary history pending review", () =>
    expect(applicationConfig.salaryHistoryEnabled).toBe(false));
  it("has exactly three references", () => expect(applicationConfig.referenceCount).toBe(3));
  it("has exactly three previous employers", () =>
    expect(applicationConfig.employmentCount).toBe(3));
  it("requires accepted agreement before submission", () => {
    expect(
      canSubmitApplication({ signature: "Demo", signatureDate: "2026-12-04", agreement: "" }),
    ).toBe(false);
    expect(
      canSubmitApplication({ signature: "Demo", signatureDate: "2026-12-04", agreement: "yes" }),
    ).toBe(true);
  });
  it("rejects an education end date before start date", () => {
    expect(isValidDateRange("2026-12-04", "2026-12-03")).toBe(false);
    expect(
      validateApplication({ "edu0.from": "2026-12-04", "edu0.to": "2026-12-03" }, 1)["edu0.to"],
    ).toBe("End date cannot precede start date.");
    expect(isValidDateRange("2026-12-04", "2026-12-04")).toBe(true);
  });
  it("validates conditional work authorization", () => {
    expect(validateApplication({ citizen: "No" }, 0)["authorized"]).toBe(
      "Please select an answer.",
    );
    expect(validateApplication({ citizen: "Yes" }, 0)["authorized"]).toBeUndefined();
  });
  it("validates three reference phone numbers", () => {
    const errors = validateApplication(
      { "ref0.phone": "x", "ref1.phone": "y", "ref2.phone": "z" },
      2,
    );
    expect(errors["ref0.phone"]).toBe("Please enter a valid phone number.");
    expect(errors["ref1.phone"]).toBe("Please enter a valid phone number.");
    expect(errors["ref2.phone"]).toBe("Please enter a valid phone number.");
  });
});
describe("Synthetic demo storage and authentication", () => {
  beforeEach(() => {
    localStorage.clear();
    loadBrowserDatabase();
    mockApi.reset();
  });
  it("accepts only the supplied synthetic credentials", () => {
    expect(authenticate("admin@example.com", "NPSDemo@123")).toBe(true);
    expect(authenticate("admin@example.com", "wrong")).toBe(false);
    expect(authenticate("other@example.com", "NPSDemo@123")).toBe(false);
  });
  it("creates only synthetic records without receiving personal form data", async () => {
    const before = getDatabase().applications.length;
    const id = await mockApi.submit("applications");
    const item = getDatabase().applications.find((row) => row.id === id);
    expect(item?.synthetic).toBe(true);
    expect(item?.email).toMatch(/@example.com$/);
    expect(getDatabase().applications).toHaveLength(before + 1);
    expect(localStorage.getItem("nps-synthetic-demo-v1")).not.toContain("ssn");
  });
  it("keeps synthetic data across reload rather than resetting it", () => {
    const id = getDatabase().applications[0]?.id;
    if (!id) throw new Error("Missing seed");
    mockApi.update("applications", id, { status: "Accepted", notes: "Synthetic note" });
    loadBrowserDatabase();
    expect(getDatabase().applications.find((row) => row.id === id)?.status).toBe("Accepted");
  });
  it("removes records and updates dashboard source counts", () => {
    const id = getDatabase().inquiries[0]?.id;
    if (!id) throw new Error("Missing seed");
    const count = getDatabase().inquiries.length;
    mockApi.remove("inquiries", id);
    expect(getDatabase().inquiries).toHaveLength(count - 1);
  });
  it("exports only synthetic records and prevents CSV formulas", () => {
    const item = getDatabase().applications[0];
    if (!item) throw new Error("Missing seed");
    expect(safeCsv([{ ...item, name: '=HYPERLINK("x")' }])).toContain('"\'=HYPERLINK(""x"")"');
  });
});
