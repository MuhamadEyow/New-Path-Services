import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Search, Download, Eye, Trash2, ArrowLeft, ArrowRight, Save, Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useDatabase } from "@/services/store";
import { mockApi, statuses, safeCsv, type RecordKind } from "@/services/mock";
import { ConfirmDialog } from "@/components/site/confirm";
import { Notice } from "@/components/site/common";
import { AdminLayout } from "./layout";
import { StatusBadge } from "./dashboard";
const titleFor = (kind: RecordKind) =>
  kind === "applications"
    ? "Employment Applications"
    : kind === "inquiries"
      ? "Service Inquiries"
      : "Contact Messages";
const listRoute = (kind: RecordKind) =>
  kind === "applications"
    ? ("/admin/applications" as const)
    : kind === "inquiries"
      ? ("/admin/inquiries" as const)
      : ("/admin/messages" as const);
const detailRoute = (kind: RecordKind) =>
  kind === "applications"
    ? ("/admin/applications/$id" as const)
    : kind === "inquiries"
      ? ("/admin/inquiries/$id" as const)
      : ("/admin/messages/$id" as const);
export function RecordsPage({ kind }: { kind: RecordKind }) {
  const db = useDatabase();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [topic, setTopic] = useState("");
  const [date, setDate] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [deletion, setDeletion] = useState("");
  const rows = db[kind]
    .filter(
      (row) =>
        `${row.name} ${row.id} ${row.topic}`.toLowerCase().includes(query.toLowerCase()) &&
        (!status || row.status === status) &&
        (!topic || row.topic === topic) &&
        (!date || row.date === date),
    )
    .sort((a, b) =>
      sort === "newest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date),
    );
  const pages = Math.max(1, Math.ceil(rows.length / 5));
  const currentPage = Math.min(page, pages);
  const displayed = rows.slice((currentPage - 1) * 5, currentPage * 5);
  function exportCsv() {
    const blob = new Blob([safeCsv(rows)], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `nps-synthetic-${kind}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
    toast.success("Synthetic data exported");
  }
  return (
    <AdminLayout title={titleFor(kind)}>
      <h1>{titleFor(kind)}</h1>
      <p>
        Search and manage synthetic demo records. No real applicant or client information is shown.
      </p>
      <div className="admin-toolbar">
        <div className="search-wrap">
          <Search />
          <input
            aria-label="Search records"
            placeholder="Search name, reference or topic…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <select
          className="admin-filter"
          aria-label="Filter by status"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Statuses</option>
          {statuses[kind].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
        {kind === "inquiries" && (
          <select
            className="admin-filter"
            aria-label="Filter by service"
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Services</option>
            {[...new Set(db[kind].map((row) => row.topic))].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        )}
        <input
          className="admin-filter"
          type="date"
          aria-label="Filter by date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setPage(1);
          }}
        />
        <select
          className="admin-filter"
          aria-label="Sort records"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
        <Button variant="outline" onClick={exportCsv}>
          <Download />
          Export CSV
        </Button>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Reference</th>
              <th>{kind === "messages" ? "Sender" : "Name"}</th>
              <th>
                {kind === "applications"
                  ? "Position Applied For"
                  : kind === "inquiries"
                    ? "Service Requested"
                    : "Subject"}
              </th>
              {kind === "inquiries" && <th>Contact Method</th>}
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayed.map((row) => (
              <tr key={row.id}>
                <td>{row.id}</td>
                <td>{row.name}</td>
                <td>{row.topic}</td>
                {kind === "inquiries" && <td>{row.method}</td>}
                <td>{row.date}</td>
                <td>
                  <StatusBadge status={row.status} />
                </td>
                <td>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" asChild>
                      <Link
                        to={detailRoute(kind)}
                        params={{ id: row.id }}
                        aria-label={`View ${row.id}`}
                        title="View record"
                      >
                        <Eye />
                      </Link>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Delete ${row.id}`}
                      title="Delete demo record"
                      onClick={() => setDeletion(row.id)}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && (
          <div className="empty-state">
            <Search size={36} />
            <h3>No matching records</h3>
            <p>Try changing your search or filters.</p>
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setStatus("");
                setTopic("");
                setDate("");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
      <div className="pagination">
        <span>
          {rows.length} synthetic {kind} · Page {currentPage} of {pages}
        </span>
        <div>
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous page"
            disabled={currentPage <= 1}
            onClick={() => setPage(currentPage - 1)}
          >
            <ArrowLeft />
          </Button>
          <span>
            {currentPage} / {pages}
          </span>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next page"
            disabled={currentPage >= pages}
            onClick={() => setPage(currentPage + 1)}
          >
            <ArrowRight />
          </Button>
        </div>
      </div>
      <ConfirmDialog
        open={Boolean(deletion)}
        onCancel={() => setDeletion("")}
        onConfirm={() => {
          mockApi.remove(kind, deletion);
          setDeletion("");
          toast.success("Demo record deleted");
        }}
        title="Delete this demo record?"
        description="This removes the synthetic record from this browser. No real person or application is affected."
        confirmLabel="Delete Record"
        destructive
      />
    </AdminLayout>
  );
}
export function RecordDetail({ kind, id }: { kind: RecordKind; id: string }) {
  const db = useDatabase();
  const row = db[kind].find((item) => item.id === id);
  const [status, setStatus] = useState(row?.status ?? "New");
  const [notes, setNotes] = useState(row?.notes ?? "");
  const [deletion, setDeletion] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    setStatus(row?.status ?? "New");
    setNotes(row?.notes ?? "");
  }, [id, row?.status, row?.notes]);
  if (!row)
    return (
      <AdminLayout title="Record Unavailable">
        <h1>Demo Record Not Found</h1>
        <p>This record may have been removed.</p>
        <Button asChild variant="outline">
          <Link to={listRoute(kind)}>Back to Records</Link>
        </Button>
      </AdminLayout>
    );
  return (
    <AdminLayout title={titleFor(kind)}>
      <Link className="text-link mb-5" to={listRoute(kind)}>
        <ArrowLeft />
        Back to {titleFor(kind)}
      </Link>
      <h1>{row.name}</h1>
      <p>
        {row.id} · Submitted {row.date} · Synthetic record
      </p>
      <div className="admin-detail">
        <div>
          <section className="card">
            <h3>
              {kind === "applications"
                ? "Applicant Information"
                : kind === "inquiries"
                  ? "Inquiry Information"
                  : "Message Information"}
            </h3>
            <dl className="detail-grid">
              {[
                ["Full Name", row.name],
                ["Email", row.email],
                ["Phone", row.phone],
                [
                  kind === "applications"
                    ? "Position"
                    : kind === "inquiries"
                      ? "Service"
                      : "Subject",
                  row.topic,
                ],
                ["Date", row.date],
                ["Preferred Contact", row.method],
                ["Address", "123 Example Avenue, Sample City, MN 00000"],
                ["Status", row.status],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          {kind === "applications" ? (
            <>
              <section className="card">
                <h3>Education</h3>
                {["High School", "College", "Other Education"].map((name) => (
                  <div className="review-section" key={name}>
                    <h4>{name}</h4>
                    <dl className="detail-grid mt-3">
                      {[
                        ["Institution", "Example Learning Center"],
                        ["Address", "Synthetic address"],
                        ["From Date", "2018-09-01"],
                        ["To Date", "2020-06-01"],
                        ["Graduated", "Yes"],
                        ["Diploma / Degree", "Synthetic qualification"],
                      ].map(([label, value]) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </section>
              <section className="card">
                <h3>Professional References</h3>
                {[1, 2, 3].map((n) => (
                  <div className="review-section" key={n}>
                    <h4>Reference {n}</h4>
                    <dl className="detail-grid mt-3">
                      {[
                        ["Full Name", `Reference ${n} Example`],
                        ["Relationship", "Professional contact"],
                        ["Company", "Demo Company"],
                        ["Phone", "202-555-0100"],
                        ["Address", "Synthetic address"],
                      ].map(([label, value]) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </section>
              <section className="card">
                <h3>Previous Employment</h3>
                {[1, 2, 3].map((n) => (
                  <div className="review-section" key={n}>
                    <h4>Employment {n}</h4>
                    <dl className="detail-grid mt-3">
                      {[
                        ["Company", "Demo Organization"],
                        ["Phone", "202-555-0100"],
                        ["Company Address", "Synthetic address"],
                        ["Supervisor", "Example Supervisor"],
                        ["Job Title", "Demo role"],
                        ["Starting Salary", "Disabled pending legal review"],
                        ["Ending Salary", "Disabled pending legal review"],
                        ["Responsibilities", "Synthetic responsibilities"],
                        ["From Date", "2020-01-01"],
                        ["To Date", "2022-01-01"],
                        ["Reason for Leaving", "Demonstration only"],
                        ["May Contact Supervisor", "Yes"],
                      ].map(([label, value]) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </section>
              <section className="card">
                <h3>Disclaimer and Signature</h3>
                <p>Agreement: Accepted (synthetic)</p>
                <p>Typed Signature: Demo Applicant</p>
                <p>Signature Date: {row.date}</p>
              </section>
            </>
          ) : (
            <section className="card">
              <h3>{kind === "messages" ? "Message" : "Additional Information"}</h3>
              <p>{row.message}</p>
            </section>
          )}
        </div>
        <aside>
          <section className="card">
            <h3>Manage Record</h3>
            <div className="form-stack">
              <div className="field">
                <label htmlFor="record-status">Status</label>
                <select
                  id="record-status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  {statuses[kind].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="record-notes">Internal Demo Notes</label>
                <textarea
                  id="record-notes"
                  value={notes}
                  placeholder="Fictional, non-sensitive notes only"
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
              <Button
                onClick={() => {
                  mockApi.update(kind, id, { status, notes });
                  toast.success("Demo record updated");
                }}
              >
                <Save />
                Save Changes
              </Button>
              {kind === "messages" && (
                <>
                  <Button
                    variant="outline"
                    onClick={() => {
                      const next = row.status === "Unread" ? "Read" : "Unread";
                      setStatus(next);
                      mockApi.update(kind, id, { status: next, notes });
                      toast.success(`Marked ${next.toLowerCase()}`);
                    }}
                  >
                    Mark as {row.status === "Unread" ? "Read" : "Unread"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setStatus("Archived");
                      mockApi.update(kind, id, { status: "Archived", notes });
                      toast.success("Demo message archived");
                    }}
                  >
                    Archive Message
                  </Button>
                  <Button variant="outline" asChild>
                    <a href={`mailto:${row.email}?subject=${encodeURIComponent(row.topic)}`}>
                      <Mail />
                      Open Email App
                    </a>
                  </Button>
                </>
              )}
              <Button variant="destructive" onClick={() => setDeletion(true)}>
                <Trash2 />
                Delete Demo Record
              </Button>
            </div>
          </section>
          <Notice>
            Only synthetic information is displayed. Notes must be fictional and non-sensitive. No
            emails are sent by this demo.
          </Notice>
        </aside>
      </div>
      <ConfirmDialog
        open={deletion}
        onCancel={() => setDeletion(false)}
        onConfirm={() => {
          mockApi.remove(kind, id);
          void navigate({ to: listRoute(kind) });
        }}
        title="Delete this demo record?"
        description="This synthetic record will be removed from this browser."
        confirmLabel="Delete Record"
        destructive
      />
    </AdminLayout>
  );
}
