import { Link } from "@tanstack/react-router";
import { FileText, HandHeart, Mail, FileClock, ArrowRight } from "lucide-react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { useDatabase } from "@/services/store";
import { statuses } from "@/services/mock";
import { AdminLayout } from "./layout";
export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`status-badge ${["Accepted", "Resolved", "Replied", "Contacted", "Shortlisted"].includes(status) ? "success" : ""}`}
    >
      {status}
    </span>
  );
}
export function AdminDashboard() {
  const db = useDatabase();
  const stats = [
    {
      name: "Total Applications",
      value: db.applications.length,
      icon: FileText,
      to: "/admin/applications" as const,
    },
    {
      name: "New Applications",
      value: db.applications.filter((row) => row.status === "New").length,
      icon: FileClock,
      to: "/admin/applications" as const,
    },
    {
      name: "Total Service Inquiries",
      value: db.inquiries.length,
      icon: HandHeart,
      to: "/admin/inquiries" as const,
    },
    {
      name: "Unread Messages",
      value: db.messages.filter((row) => row.status === "Unread").length,
      icon: Mail,
      to: "/admin/messages" as const,
    },
  ];
  const distribution = statuses.applications
    .map((name) => ({ name, value: db.applications.filter((row) => row.status === name).length }))
    .filter((item) => item.value > 0);
  const dates = [...new Set(db.inquiries.map((row) => row.date))].sort();
  const trend = dates.map((date) => ({
    date: date.slice(5),
    inquiries: db.inquiries.filter((row) => row.date === date).length,
  }));
  const colors = [
    "var(--primary)",
    "var(--brand-ink)",
    "var(--deep-orange)",
    "var(--success)",
    "var(--muted-foreground)",
    "var(--border)",
  ];
  return (
    <AdminLayout title="Dashboard">
      <h1>A Clear View of Your Demo</h1>
      <p>All figures below are calculated from synthetic demonstration records.</p>
      <div className="admin-summary">
        {stats.map((stat) => (
          <Link className="card stat-card" to={stat.to} key={stat.name}>
            <div className="stat-top">
              <small>{stat.name}</small>
              <stat.icon />
            </div>
            <strong>{stat.value}</strong>
          </Link>
        ))}
      </div>
      <div className="admin-charts">
        <section className="card">
          <h3>Application Status Distribution</h3>
          <div className="chart-frame">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  isAnimationActive={false}
                  data={distribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={65}
                  outerRadius={95}
                >
                  {distribution.map((item, i) => (
                    <Cell key={item.name} fill={colors[i % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-3 flex-wrap text-xs text-muted-foreground">
            {distribution.map((item) => (
              <span key={item.name}>
                {item.name}: {item.value}
              </span>
            ))}
          </div>
        </section>
        <section className="card">
          <h3>Service Inquiry Trend · Demo Data</h3>
          <div className="chart-frame">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trend}>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis dataKey="date" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                />
                <Tooltip />
                <Bar
                  isAnimationActive={false}
                  dataKey="inquiries"
                  fill="var(--primary)"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
      {(["applications", "inquiries", "messages"] as const).map((kind) => (
        <section className="mt-8" key={kind}>
          <div className="section-header mb-4">
            <h2 className="text-xl">
              Recent{" "}
              {kind === "applications"
                ? "Employment Applications"
                : kind === "inquiries"
                  ? "Service Inquiries"
                  : "Contact Messages"}
            </h2>
            <Link
              className="text-link"
              to={
                kind === "applications"
                  ? "/admin/applications"
                  : kind === "inquiries"
                    ? "/admin/inquiries"
                    : "/admin/messages"
              }
            >
              View All
              <ArrowRight />
            </Link>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Name</th>
                  <th>
                    {kind === "applications"
                      ? "Position"
                      : kind === "inquiries"
                        ? "Service"
                        : "Subject"}
                  </th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {db[kind].slice(0, 3).map((row) => (
                  <tr key={row.id}>
                    <td>{row.id}</td>
                    <td>{row.name}</td>
                    <td>{row.topic}</td>
                    <td>
                      <StatusBadge status={row.status} />
                    </td>
                    <td>
                      <Link
                        className="text-link"
                        to={
                          kind === "applications"
                            ? "/admin/applications/$id"
                            : kind === "inquiries"
                              ? "/admin/inquiries/$id"
                              : "/admin/messages/$id"
                        }
                        params={{ id: row.id }}
                      >
                        View
                        <ArrowRight />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!db[kind].length && <div className="empty-state">No synthetic records yet.</div>}
          </div>
        </section>
      ))}
    </AdminLayout>
  );
}
