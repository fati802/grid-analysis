import Link from "next/link";
import { useRouter } from "next/router";
import { LayoutGrid, Zap, SlidersHorizontal } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: LayoutGrid },
  { href: "/templates", label: "Templates", icon: Zap },
  { href: "/builder", label: "Builder", icon: SlidersHorizontal },
];

export default function AppShell({ children }) {
  const router = useRouter();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-mark">GA</span>
        </div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.label}
                className={`sidebar-link ${router.pathname === item.href ? "active" : ""}`}
              >
                <Icon size={20} strokeWidth={2} />
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="main-content">{children}</main>
    </div>
  );
}
