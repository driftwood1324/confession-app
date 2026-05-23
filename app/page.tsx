"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Check, BookOpen, Clock, ChevronRight, Calendar } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import {
  getLastConfession,
  recordConfession,
  formatTimeSince,
  formatDate,
  formatShortDate,
  getConfessionLog,
  type ConfessionEntry,
} from "@/lib/storage";

export default function Home() {
  const [lastConfession, setLastConfession] = useState<ConfessionEntry | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [justRecorded, setJustRecorded] = useState(false);
  const [log, setLog] = useState<ConfessionEntry[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setLastConfession(getLastConfession());
    setLog(getConfessionLog());
  }, []);

  const handleRecord = () => {
    const entry = recordConfession();
    setLastConfession(entry);
    setLog(getConfessionLog());
    setShowConfirm(false);
    setJustRecorded(true);
    setTimeout(() => setJustRecorded(false), 3000);
  };

  const timeSince = mounted && lastConfession ? formatTimeSince(lastConfession.timestamp) : null;

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--navy-950)",
        display: "flex",
        flexDirection: "column",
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
          paddingBottom: "24px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
          {/* Small cross */}
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <rect x="7.5" y="1" width="3" height="16" rx="1.5" fill="var(--gold-400)" fillOpacity="0.7" />
            <rect x="1" y="6" width="16" height="3" rx="1.5" fill="var(--gold-400)" fillOpacity="0.7" />
          </svg>
          <span
            style={{
              fontFamily: "var(--font-lora)",
              fontSize: "22px",
              fontWeight: 600,
              color: "var(--text-primary)",
              letterSpacing: "-0.02em",
            }}
          >
            Reconcile
          </span>
        </div>
        <p
          style={{
            fontSize: "13px",
            color: "var(--muted)",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            fontFamily: "var(--font-inter)",
            fontWeight: 400,
          }}
        >
          Confession companion
        </p>
      </header>

      {/* Main content */}
      <main style={{ flex: 1, paddingLeft: "28px", paddingRight: "28px", paddingBottom: "100px" }}>

        {/* Time since card */}
        <div
          style={{
            backgroundColor: "var(--navy-800)",
            borderRadius: "20px",
            border: "1px solid rgba(201,169,110,0.12)",
            padding: "32px 28px",
            marginBottom: "20px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Subtle background glow */}
          <div
            style={{
              position: "absolute",
              top: "-40px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "200px",
              height: "200px",
              background: "radial-gradient(circle, rgba(201,169,110,0.06) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", marginBottom: "16px" }}>
            <Clock size={14} color="var(--muted)" strokeWidth={1.5} />
            <span
              style={{
                fontSize: "11px",
                color: "var(--muted)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                fontFamily: "var(--font-inter)",
                fontWeight: 500,
              }}
            >
              Time since last confession
            </span>
          </div>

          {!mounted ? (
            <div style={{ height: "80px" }} />
          ) : timeSince ? (
            <>
              <div
                style={{
                  fontFamily: "var(--font-lora)",
                  fontSize: "52px",
                  fontWeight: 600,
                  color: "var(--gold-400)",
                  lineHeight: 1.1,
                  marginBottom: "10px",
                  letterSpacing: "-0.02em",
                }}
              >
                {timeSince.primary}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  color: "var(--text-secondary)",
                  fontFamily: "var(--font-inter)",
                }}
              >
                {lastConfession && formatDate(lastConfession.timestamp)}
              </div>
            </>
          ) : (
            <>
              <div
                style={{
                  fontFamily: "var(--font-lora)",
                  fontSize: "28px",
                  fontWeight: 600,
                  color: "var(--text-secondary)",
                  lineHeight: 1.3,
                  marginBottom: "10px",
                }}
              >
                No record yet
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "var(--muted)",
                  fontFamily: "var(--font-inter)",
                }}
              >
                Tap the button below after your next confession
              </div>
            </>
          )}

          {justRecorded && (
            <div
              style={{
                marginTop: "16px",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                backgroundColor: "rgba(201,169,110,0.12)",
                border: "1px solid rgba(201,169,110,0.3)",
                borderRadius: "100px",
                padding: "6px 14px",
                fontSize: "13px",
                color: "var(--gold-300)",
                fontFamily: "var(--font-inter)",
              }}
            >
              <Check size={14} /> Recorded — grace received
            </div>
          )}
        </div>

        {/* Primary CTA */}
        {!showConfirm ? (
          <button
            onClick={() => setShowConfirm(true)}
            style={{
              width: "100%",
              backgroundColor: "var(--gold-400)",
              color: "var(--navy-950)",
              border: "none",
              borderRadius: "16px",
              padding: "18px 24px",
              fontSize: "16px",
              fontWeight: 700,
              fontFamily: "var(--font-inter)",
              letterSpacing: "-0.01em",
              cursor: "pointer",
              marginBottom: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              transition: "opacity 0.15s ease, transform 0.1s ease",
            }}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
            onTouchStart={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
            onTouchEnd={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <Check size={20} strokeWidth={2.5} />
            I just went to confession
          </button>
        ) : (
          <div
            style={{
              backgroundColor: "var(--navy-800)",
              border: "1px solid rgba(201,169,110,0.25)",
              borderRadius: "16px",
              padding: "20px",
              marginBottom: "12px",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-lora)",
                fontSize: "17px",
                color: "var(--text-primary)",
                marginBottom: "16px",
                fontStyle: "italic",
              }}
            >
              Record today&apos;s confession?
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => setShowConfirm(false)}
                style={{
                  flex: 1,
                  backgroundColor: "var(--navy-700)",
                  color: "var(--text-secondary)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "12px",
                  padding: "14px",
                  fontSize: "15px",
                  fontFamily: "var(--font-inter)",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleRecord}
                style={{
                  flex: 2,
                  backgroundColor: "var(--gold-400)",
                  color: "var(--navy-950)",
                  border: "none",
                  borderRadius: "12px",
                  padding: "14px",
                  fontSize: "15px",
                  fontWeight: 700,
                  fontFamily: "var(--font-inter)",
                  cursor: "pointer",
                }}
              >
                Yes, record it
              </button>
            </div>
          </div>
        )}

        {/* Secondary CTA */}
        <Link
          href="/examine"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            backgroundColor: "var(--navy-800)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "16px",
            padding: "18px 24px",
            fontSize: "15px",
            color: "var(--text-primary)",
            fontFamily: "var(--font-inter)",
            textDecoration: "none",
            marginBottom: "20px",
            fontWeight: 500,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <BookOpen size={20} color="var(--gold-400)" strokeWidth={1.8} />
            Prepare for confession
          </div>
          <ChevronRight size={18} color="var(--muted)" />
        </Link>

        {/* Recent history */}
        {log.length > 0 && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "12px" }}>
              <Calendar size={14} color="var(--muted)" />
              <span
                style={{
                  fontSize: "11px",
                  color: "var(--muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  fontFamily: "var(--font-inter)",
                  fontWeight: 500,
                }}
              >
                Recent confessions
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {log.slice(0, 5).map((entry, i) => (
                <div
                  key={entry.id}
                  style={{
                    backgroundColor: "var(--navy-800)",
                    borderRadius: "12px",
                    padding: "14px 18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    opacity: i === 0 ? 1 : 0.7,
                  }}
                >
                  <span style={{ fontSize: "14px", color: "var(--text-secondary)", fontFamily: "var(--font-inter)" }}>
                    {formatShortDate(entry.timestamp)}
                  </span>
                  {i === 0 && (
                    <span
                      style={{
                        fontSize: "10px",
                        color: "var(--gold-400)",
                        backgroundColor: "rgba(201,169,110,0.1)",
                        borderRadius: "100px",
                        padding: "3px 10px",
                        fontFamily: "var(--font-inter)",
                        fontWeight: 600,
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                      }}
                    >
                      Most recent
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
