import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  LayoutDashboard,
  FileText,
  HandHeart,
  Mail,
  Settings,
  LogOut,
  ExternalLink,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "@/components/site/common";
const links = [
  { to: "/admin/dashboard" as const, name: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/applications" as const, name: "Employment Applications", icon: FileText },
  { to: "/admin/inquiries" as const, name: "Service Inquiries", icon: HandHeart },
  { to: "/admin/messages" as const, name: "Contact Messages", icon: Mail },
  { to: "/admin/settings" as const, name: "Website Settings", icon: Settings },
];
export function AdminLayout({ title, children }: { title: string; children: ReactNode }) {
  const navigate = useNavigate();
  const path = useRouterState({ select: (state) => state.location.pathname });
  const [authenticated, setAuthenticated] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("nps-demo-session") !== "active") {
      void navigate({ to: "/admin/login" });
      return;
    }
    setAuthenticated(true);
  }, [navigate]);
  useEffect(() => {
    setMobile(false);
  }, [path]);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobile(false);
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, []);
  if (!authenticated)
    return (
      <div className="empty-state" role="status">
        Checking demo session…
      </div>
    );
  function logout() {
    sessionStorage.removeItem("nps-demo-session");
    setAuthenticated(false);
    void navigate({ to: "/admin/login" });
  }
  return (
    <div className="admin-shell">
      {mobile && <div className="modal-overlay" onClick={() => setMobile(false)} />}
      <aside className={`admin-sidebar ${collapsed ? "collapsed" : ""} ${mobile ? "open" : ""}`}>
        <div className="flex items-center">
          <Brand />
          <Button
            className="mobile-trigger"
            variant="footer"
            size="icon"
            aria-label="Close admin menu"
            onClick={() => setMobile(false)}
          >
            <X />
          </Button>
        </div>
        <nav aria-label="Administration">
          {links.map((link) => (
            <Link
              className={path.startsWith(link.to) ? "active" : ""}
              to={link.to}
              key={link.to}
              title={collapsed ? link.name : undefined}
            >
              <link.icon />
              <span className="nav-label">{link.name}</span>
            </Link>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <Button variant="footer" asChild>
            <Link to="/">
              <ExternalLink />
              <span className="nav-label">View Website</span>
            </Link>
          </Button>
          <Button variant="footer" onClick={logout}>
            <LogOut />
            <span className="nav-label">Logout</span>
          </Button>
          <p className="text-xs text-surface/60 nav-label">
            Synthetic data only.
            <br />
            Demo authentication.
          </p>
        </div>
      </aside>
      <div className="admin-main">
        <header className="admin-header">
          <div className="flex items-center gap-3">
            <Button
              className="mobile-trigger"
              variant="ghost"
              size="icon"
              aria-label="Open admin menu"
              onClick={() => setMobile(true)}
            >
              <Menu />
            </Button>
            <Button
              className="admin-collapse"
              variant="ghost"
              size="icon"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              onClick={() => setCollapsed(!collapsed)}
            >
              {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            </Button>
            <h2>{title}</h2>
          </div>
          <span className="status-badge">DEMO WORKSPACE</span>
        </header>
        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
}
