"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, Heart, Settings } from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/examine", label: "Examine", icon: BookOpen },
  { href: "/contrition", label: "Contrition", icon: Heart },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      style={{
        position: "fixed",
        bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "100%",
        maxWidth: "430px",
        backgroundColor: "var(--navy-800)",
        borderTop: "1px solid rgba(201,169,110,0.12)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
        paddingTop: "8px",
        zIndex: 50,
      }}
    >
      {navItems.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "4px",
              padding: "4px 16px 8px",
              color: active ? "var(--gold-400)" : "var(--muted)",
              textDecoration: "none",
              transition: "color 0.15s ease",
            }}
          >
            <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
            <span
              style={{
                fontSize: "10px",
                fontFamily: "var(--font-inter)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                fontWeight: active ? 600 : 400,
              }}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
