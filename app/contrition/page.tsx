"use client";

import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const PRAYERS = [
  {
    id: "traditional",
    label: "Traditional",
    title: "Act of Contrition",
    text: `O my God,
I am heartily sorry for having offended Thee,
and I detest all my sins because of Thy just punishments,
but most of all because they offend Thee, my God,
who art all good and deserving of all my love.
I firmly resolve, with the help of Thy grace,
to sin no more and to avoid the near occasions of sin.
Amen.`,
    note: "Traditional form. Widely used before and after Vatican II.",
  },
  {
    id: "contemporary",
    label: "Contemporary",
    title: "Act of Contrition",
    text: `My God,
I am sorry for my sins with all my heart.
In choosing to do wrong and failing to do good,
I have sinned against You whom I should love above all things.
I firmly intend, with your help,
to do penance, to sin no more,
and to avoid whatever leads me to sin.
Our Savior Jesus Christ suffered and died for us.
In his name, my God, have mercy.`,
    note: "Contemporary form used in many parishes today.",
  },
  {
    id: "short",
    label: "Brief",
    title: "Short Act of Contrition",
    text: `O my God, I am sorry for my sins
because they offend You.
I know I should love You above all things.
Help me to do penance, to sin no more,
and to avoid whatever leads me to sin.
Amen.`,
    note: "A shorter form — useful when time is short.",
  },
];

export default function ContritionPage() {
  const [activeId, setActiveId] = useState("traditional");
  const active = PRAYERS.find((p) => p.id === activeId)!;

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--navy-950)",
        maxWidth: "430px",
        margin: "0 auto",
        position: "relative",
      }}
    >
      {/* Header */}
      <header
        style={{
          paddingTop: "60px",
          paddingLeft: "28px",
          paddingRight: "28px",
          paddingBottom: "20px",
        }}
      >
        <h1
          style={{
            fontFamily: "var(--font-lora)",
            fontSize: "28px",
            fontWeight: 600,
            color: "var(--text-primary)",
            margin: 0,
            marginBottom: "6px",
            letterSpacing: "-0.02em",
          }}
        >
          Act of Contrition
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: "var(--muted)",
            fontFamily: "var(--font-inter)",
            margin: 0,
          }}
        >
          Pray before or after confession
        </p>
      </header>

      {/* Prayer version selector */}
      <div style={{ paddingLeft: "28px", paddingRight: "28px", marginBottom: "24px" }}>
        <div style={{ display: "flex", gap: "8px" }}>
          {PRAYERS.map((p) => (
            <button
              key={p.id}
              onClick={() => setActiveId(p.id)}
              style={{
                backgroundColor: activeId === p.id ? "rgba(201,169,110,0.12)" : "var(--navy-800)",
                border: activeId === p.id ? "1px solid rgba(201,169,110,0.3)" : "1px solid rgba(255,255,255,0.05)",
                borderRadius: "100px",
                padding: "8px 16px",
                fontSize: "13px",
                fontFamily: "var(--font-inter)",
                fontWeight: activeId === p.id ? 600 : 400,
                color: activeId === p.id ? "var(--gold-300)" : "var(--text-secondary)",
                cursor: "pointer",
                transition: "all 0.15s ease",
                whiteSpace: "nowrap",
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <main style={{ paddingLeft: "28px", paddingRight: "28px", paddingBottom: "120px" }}>
        {/* Prayer card */}
        <div
          style={{
            backgroundColor: "var(--navy-800)",
            borderRadius: "20px",
            border: "1px solid rgba(201,169,110,0.12)",
            padding: "36px 32px",
            marginBottom: "20px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative */}
          <div
            style={{
              position: "absolute",
              top: "-30px",
              right: "-30px",
              width: "120px",
              height: "120px",
              background: "radial-gradient(circle, rgba(201,169,110,0.05) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          {/* Small cross at top */}
          <div style={{ textAlign: "center", marginBottom: "28px" }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="8.5" y="1" width="3" height="18" rx="1.5" fill="var(--gold-400)" fillOpacity="0.5" />
              <rect x="1" y="7" width="18" height="3" rx="1.5" fill="var(--gold-400)" fillOpacity="0.5" />
            </svg>
          </div>

          <pre
            style={{
              fontFamily: "var(--font-lora)",
              fontSize: "18px",
              lineHeight: "1.85",
              color: "var(--text-primary)",
              whiteSpace: "pre-wrap",
              margin: 0,
              fontWeight: 400,
              letterSpacing: "0.01em",
            }}
          >
            {active.text}
          </pre>
        </div>

        {/* Version note */}
        <p
          style={{
            fontSize: "12px",
            color: "var(--muted)",
            fontFamily: "var(--font-inter)",
            textAlign: "center",
            marginBottom: "32px",
            fontStyle: "italic",
          }}
        >
          {active.note}
        </p>

        {/* Divider + context */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: "24px",
            marginBottom: "20px",
          }}
        >
          <p
            style={{
              fontSize: "13px",
              color: "var(--muted)",
              fontFamily: "var(--font-inter)",
              lineHeight: "1.7",
              marginBottom: "20px",
            }}
          >
            The Act of Contrition is a prayer of sorrow for sin. It&apos;s prayed during confession, 
            typically after the priest assigns your penance. It can also be prayed at any time — 
            especially at the end of the day.
          </p>

          <p
            style={{
              fontSize: "13px",
              color: "var(--muted)",
              fontFamily: "var(--font-inter)",
              lineHeight: "1.7",
            }}
          >
            Three things matter: genuine sorrow, firm intention to amend, and trust in God&apos;s mercy.
            The exact words are secondary.
          </p>
        </div>

        {/* Link to examine */}
        <Link
          href="/examine"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "var(--navy-800)",
            borderRadius: "14px",
            padding: "18px 20px",
            textDecoration: "none",
            border: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <div>
            <p style={{ margin: 0, fontSize: "14px", fontFamily: "var(--font-inter)", fontWeight: 600, color: "var(--text-primary)", marginBottom: "2px" }}>
              Not ready yet?
            </p>
            <p style={{ margin: 0, fontSize: "13px", fontFamily: "var(--font-inter)", color: "var(--muted)" }}>
              Examination of conscience
            </p>
          </div>
          <ChevronRight size={18} color="var(--muted)" />
        </Link>
      </main>

      <BottomNav />
    </div>
  );
}
