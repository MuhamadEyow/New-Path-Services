import { defaultSettings, type WebsiteSettings } from "@/data/content";
export type RecordKind = "applications" | "inquiries" | "messages";
export interface DemoRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  topic: string;
  date: string;
  status: string;
  method: string;
  notes: string;
  message: string;
  synthetic: true;
}
export interface MockDatabase {
  applications: DemoRecord[];
  inquiries: DemoRecord[];
  messages: DemoRecord[];
  settings: WebsiteSettings;
}
export const statuses: Record<RecordKind, string[]> = {
  applications: [
    "New",
    "Under Review",
    "Shortlisted",
    "Interview Scheduled",
    "Accepted",
    "Rejected",
  ],
  inquiries: ["New", "In Progress", "Contacted", "Resolved", "Closed"],
  messages: ["Unread", "Read", "Replied", "Archived"],
};
const key = "nps-synthetic-demo-v1";
let memory: MockDatabase | undefined;
const listeners = new Set<() => void>();
function record(kind: RecordKind, index: number): DemoRecord {
  const names = [
    "Jordan Sample",
    "Alex Example",
    "Morgan Demo",
    "Taylor Sample",
    "Casey Example",
    "Riley Demo",
    "Sam Sample",
    "Avery Example",
  ];
  const options =
    kind === "applications"
      ? ["General employment application", "Support professional interest"]
      : kind === "inquiries"
        ? [
            "Companion Services",
            "Waivered Case Management",
            "Personal Support",
            "245D Waivered Services",
          ]
        : ["General Inquiry", "Employment Inquiry", "Other"];
  return {
    id: `${kind === "applications" ? "APP" : kind === "inquiries" ? "INQ" : "MSG"}-DEMO-${String(index + 1).padStart(4, "0")}`,
    name: names[index % names.length] ?? "Demo Person",
    email: `sample${index + 1}@example.com`,
    phone: "202-555-0100",
    topic: options[index % options.length] ?? "General Inquiry",
    date: `2026-12-${String(Math.max(1, 4 - (index % 4))).padStart(2, "0")}`,
    status: statuses[kind][index % Math.min(3, statuses[kind].length)] ?? "New",
    method: index % 2 === 0 ? "Email" : "Phone",
    notes: "",
    message:
      "This is a synthetic demonstration record. It does not represent a real person, applicant, or service request.",
    synthetic: true,
  };
}
export function seed(): MockDatabase {
  return {
    applications: Array.from({ length: 8 }, (_, i) => record("applications", i)),
    inquiries: Array.from({ length: 6 }, (_, i) => record("inquiries", i)),
    messages: Array.from({ length: 5 }, (_, i) => record("messages", i)),
    settings: { ...defaultSettings },
  };
}
export function getDatabase(): MockDatabase {
  if (memory) return memory;
  let saved: string | null = null;
  try {
    if (typeof window !== "undefined") saved = localStorage.getItem(key);
    if (saved) {
      memory = JSON.parse(saved) as MockDatabase;
      if (memory.settings?.heading === "Empowering Individuals. Creating New Paths.") {
        memory.settings.heading = defaultSettings.heading;
      }
      if (
        memory.settings?.description ===
        "At New Path Services, LLC, we empower individuals to live meaningful, independent, and determined lives through person-centered support, cultural understanding, and respect for individual choice."
      ) {
        memory.settings.description = defaultSettings.description;
      }
    }
  } catch {
    /* Corrupt storage safely falls back to synthetic data. */
  }
  memory ??= seed();
  return memory;
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(getDatabase()));
  } catch {
    /* In-memory mode remains available when storage is blocked. */
  }
  listeners.forEach((fn) => fn());
}
export function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
export function loadBrowserDatabase() {
  memory = undefined;
  getDatabase();
  save();
}
export const mockApi = {
  async submit(kind: RecordKind) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const db = getDatabase();
    const item = record(kind, db[kind].length);
    item.id = `${kind === "applications" ? "APP" : kind === "inquiries" ? "INQ" : "MSG"}-DEMO-${Date.now().toString(36).toUpperCase()}`;
    item.status = statuses[kind][0] ?? "New";
    item.date = new Date().toISOString().slice(0, 10);
    db[kind].unshift(item);
    save();
    return item.id;
  },
  update(kind: RecordKind, id: string, patch: Pick<DemoRecord, "status" | "notes">) {
    const item = getDatabase()[kind].find((row) => row.id === id);
    if (item) {
      item.status = patch.status;
      item.notes = patch.notes;
      save();
    }
  },
  remove(kind: RecordKind, id: string) {
    const db = getDatabase();
    db[kind] = db[kind].filter((row) => row.id !== id);
    save();
  },
  settings(settings: WebsiteSettings) {
    getDatabase().settings = settings;
    save();
  },
  reset() {
    memory = seed();
    save();
  },
};
export function authenticate(email: string, password: string) {
  return email === "admin@example.com" && password === "NPSDemo@123";
}
export function filterServices<T extends { name: string; description: string }>(
  items: T[],
  query: string,
) {
  return items.filter((item) =>
    `${item.name} ${item.description}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
}
export function safeCsv(items: DemoRecord[]) {
  const cell = (value: string) =>
    `"${(/^[=+@-]/.test(value) ? "'" : "") + value.replaceAll('"', '""')}"`;
  return [
    "ID,Name,Email,Topic,Date,Status",
    ...items
      .filter((item) => item.synthetic)
      .map((item) =>
        [item.id, item.name, item.email, item.topic, item.date, item.status].map(cell).join(","),
      ),
  ].join("\n");
}
