import { useEffect, useState } from "react";
import { Save, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useSettings } from "@/services/store";
import { mockApi } from "@/services/mock";
import { defaultSettings, type WebsiteSettings } from "@/data/content";
import { Brand, Notice } from "@/components/site/common";
import { ConfirmDialog } from "@/components/site/confirm";
import { AdminLayout } from "./layout";
export function AdminSettings() {
  const settings = useSettings();
  const [draft, setDraft] = useState<WebsiteSettings>({ ...settings });
  const [confirm, setConfirm] = useState<"reset" | "restore" | "">("");
  useEffect(() => {
    setDraft({ ...settings });
  }, [settings]);
  function change(key: keyof WebsiteSettings, value: string) {
    setDraft((previous) => ({ ...previous, [key]: value }));
  }
  const fields = (items: [keyof WebsiteSettings, string][], long = false) => (
    <div className="form-grid">
      {items.map(([key, label]) => (
        <div className={`field ${long ? "wide" : ""}`} key={key}>
          <label htmlFor={`setting-${key}`}>{label}</label>
          {long ? (
            <textarea
              id={`setting-${key}`}
              value={draft[key]}
              onChange={(e) => change(key, e.target.value)}
            />
          ) : (
            <input
              id={`setting-${key}`}
              required
              type={key === "email" ? "email" : "text"}
              value={draft[key]}
              onChange={(e) => change(key, e.target.value)}
            />
          )}
        </div>
      ))}
    </div>
  );
  return (
    <AdminLayout title="Website Settings">
      <h1>Website Settings</h1>
      <p>Changes to public company information update this browser’s demonstration website.</p>
      <form
        className="settings-grid"
        onSubmit={(event) => {
          event.preventDefault();
          mockApi.settings(draft);
          toast.success("Demo website settings saved");
        }}
      >
        <section className="card">
          <h2>Company Information</h2>
          {fields([
            ["name", "Company Name"],
            ["tagline", "Official Tagline"],
            ["director", "Executive Director"],
            ["phone", "Phone Number"],
            ["email", "Email Address"],
            ["address", "Full Address"],
          ])}
        </section>
        <section className="card">
          <h2>Brand Settings</h2>
          <div className="mb-6">
            <Brand />
          </div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="primary-color">Primary Color</label>
              <div className="color-setting">
                <input
                  id="primary-color"
                  type="color"
                  value={draft.primaryColor}
                  onChange={(e) => change("primaryColor", e.target.value)}
                />
                <span className="text-sm">{draft.primaryColor}</span>
              </div>
            </div>
            <div className="field">
              <label htmlFor="secondary-color">Secondary Color</label>
              <div className="color-setting">
                <input
                  id="secondary-color"
                  type="color"
                  value={draft.secondaryColor}
                  onChange={(e) => change("secondaryColor", e.target.value)}
                />
                <span className="text-sm">{draft.secondaryColor}</span>
              </div>
            </div>
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            The company emblem is shown exactly as supplied. Saved colors appear on the website.
          </p>
          <div className="theme-preview">
            <span>Website Theme Preview</span>
            <div className="actions">
              <Button type="button" disabled>
                Get Support
              </Button>
              <Button variant="ink" type="button" disabled>
                Contact Our Team
              </Button>
            </div>
          </div>
        </section>
        <section className="card">
          <h2>Website Content</h2>
          {fields(
            [
              ["heading", "Homepage Heading"],
              ["description", "Homepage Description"],
              ["about", "About Us Content"],
              ["mission", "Mission Statement"],
              ["vision", "Vision Statement"],
            ],
            true,
          )}
        </section>
        <Button type="submit">
          <Save />
          Save Demo Settings
        </Button>
      </form>
      <section className="card mt-8 max-w-4xl">
        <h2 className="text-xl mb-4">Demo Data Settings</h2>
        <Notice>
          Resetting removes synthetic records and restores original public settings in this browser.
          No personal documents are stored.
        </Notice>
        <div className="actions">
          <Button variant="outline" onClick={() => setConfirm("restore")}>
            <RotateCcw />
            Restore Original Company Information
          </Button>
          <Button variant="destructive" onClick={() => setConfirm("reset")}>
            <RotateCcw />
            Reset All Demo Data
          </Button>
        </div>
      </section>
      <ConfirmDialog
        open={Boolean(confirm)}
        onCancel={() => setConfirm("")}
        onConfirm={() => {
          if (confirm === "reset") mockApi.reset();
          else mockApi.settings({ ...defaultSettings });
          setDraft({ ...defaultSettings });
          setConfirm("");
          toast.success("Original demo settings restored");
        }}
        title={
          confirm === "reset" ? "Reset all demo data?" : "Restore original company information?"
        }
        description={
          confirm === "reset"
            ? "All synthetic records and settings in this browser will return to the initial demonstration."
            : "This restores the original verified company details and brand settings."
        }
        confirmLabel="Restore"
      />
    </AdminLayout>
  );
}
