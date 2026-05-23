"use client";

import { useState, useEffect } from "react";
import { Bell, Trash2, Check } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import {
  getReminderInterval,
  setReminderInterval,
  getCustomIntervalDays,
  setCustomIntervalDays,
  type ReminderInterval,
  getLastConfession,
  getConfessionLog,
  formatShortDate,
} from "@/lib/storage";

const INTERVAL_OPTIONS: { value: ReminderInterval; label: string; description: string }[] = [
  { value: "weekly", label: "Weekly", description: "Reminder after 7 days" },
  { value: "biweekly", label: "Every 2 weeks", description: "Reminder after 14 days" },
  { value: "monthly", label: "Monthly", description: "Reminder after 30 days" },
  { value: "custom", label: "Custom", description: "Set your own interval" },
];

export default function SettingsPage() {
  const [interval, setInterval] = useState<ReminderInterval>("monthly");
  const [customDays, setCustomDays] = useState(30);
  const [saved, setSaved] = useState(false);
  const [logCount, setLogCount] = useState(0);
  const [clearConfirm, setClearConfirm] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setInterval(getReminderInterval());
    setCustomDays(getCustomIntervalDays());
    setLogCount(getConfessionLog().length);
  }, []);

  const handleSave = () => {
    setReminderInterval(interval);
    if (interval === "custom") {
      setCustomIntervalDays(customDays);
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleClearData = () => {
    if (!clearConfirm) {
      setClearConfirm(true);
      return;
    }
    // Clear all data
    localStorage.removeItem("reconcile_last_confession");
    localStorage.removeItem("reconcile_confession_log");
    localStorage.removeItem("reconcile_reminder_interval");
    localStorage.removeItem("reconcile_custom_interval_days");
    setLogCount(0);
    setClearConfirm(false);
  };

  const handleIntervalChange = (val: ReminderInterval) => {
    setInterval(val);
    setSaved(false);
  };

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
          Settings
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: "var(--muted)",
            fontFamily: "var(--font-inter)",
            margin: 0,
          }}
        >
          Reminder preferences and data
        </p>
      </header>

      <main style={{ paddingLeft: "28px", paddingRight: "28px", paddingBottom: "120px" }}>

        {/* Reminder section */}
        <div style={{ marginBottom: "32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
            <Bell size={15} color="var(--gold-400)" strokeWidth={1.8} />
            <span
              style={{
                fontSize: "11px",
                color: "var(--muted)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                fontFamily: "var(--font-inter)",
                fontWeight: 600,
              }}
            >
              Reminder interval
            </span>
          </div>

          <div
            style={{
              backgroundColor: "var(--navy-800)",
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            {INTERVAL_OPTIONS.map((opt, i) => (
              <button
                key={opt.value}
                onClick={() => handleIntervalChange(opt.value)}
                style={{
                  width: "100%",
                  backgroundColor: "transparent",
                  border: "none",
                  borderBottom:
                    i < INTERVAL_OPTIONS.length - 1
                      ? "1px solid rgba(255,255,255,0.05)"
                      : "none",
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "15px",
                      fontFamily: "var(--font-inter)",
                      fontWeight: 500,
                      color: interval === opt.value ? "var(--gold-300)" : "var(--text-primary)",
                      marginBottom: "2px",
                    }}
                  >
                    {opt.label}
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      fontFamily: "var(--font-inter)",
                      color: "var(--muted)",
                    }}
                  >
                    {opt.description}
                  </div>
                </div>
                {interval === opt.value && (
                  <div
                    style={{
                      width: "22px",
                      height: "22px",
                      borderRadius: "50%",
                      backgroundColor: "rgba(201,169,110,0.15)",
                      border: "1px solid rgba(201,169,110,0.4)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Check size={12} color="var(--gold-400)" strokeWidth={2.5} />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Custom days input */}
          {interval === "custom" && (
            <div
              style={{
                marginTop: "12px",
                backgroundColor: "var(--navy-800)",
                borderRadius: "14px",
                padding: "16px 20px",
                border: "1px solid rgba(201,169,110,0.15)",
                display: "flex",
                alignItems: "center",
                gap: "14px",
              }}
            >
              <span style={{ fontSize: "14px", fontFamily: "var(--font-inter)", color: "var(--text-secondary)", flex: 1 }}>
                Remind me after
              </span>
              <input
                type="number"
                min={1}
                max={365}
                value={customDays}
                onChange={(e) => setCustomDays(parseInt(e.target.value, 10) || 1)}
                style={{
                  width: "60px",
                  backgroundColor: "var(--navy-700)",
                  border: "1px solid rgba(201,169,110,0.2)",
                  borderRadius: "8px",
                  padding: "8px 10px",
                  fontSize: "15px",
                  fontFamily: "var(--font-inter)",
                  color: "var(--gold-300)",
                  textAlign: "center",
                  outline: "none",
                }}
              />
              <span style={{ fontSize: "14px", fontFamily: "var(--font-inter)", color: "var(--text-secondary)" }}>
                days
              </span>
            </div>
          )}

          {/* Save button */}
          <button
            onClick={handleSave}
            style={{
              marginTop: "14px",
              width: "100%",
              backgroundColor: saved ? "rgba(201,169,110,0.1)" : "var(--gold-400)",
              color: saved ? "var(--gold-300)" : "var(--navy-950)",
              border: saved ? "1px solid rgba(201,169,110,0.3)" : "none",
              borderRadius: "14px",
              padding: "16px",
              fontSize: "15px",
              fontWeight: 700,
              fontFamily: "var(--font-inter)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              transition: "all 0.2s ease",
            }}
          >
            {saved ? (
              <>
                <Check size={16} strokeWidth={2.5} />
                Saved
              </>
            ) : (
              "Save preferences"
            )}
          </button>

          <p
            style={{
              fontSize: "12px",
              color: "var(--muted)",
              fontFamily: "var(--font-inter)",
              textAlign: "center",
              marginTop: "10px",
              fontStyle: "italic",
            }}
          >
            Push notifications require the native iOS app — coming later.
            <br />This saves your preference for future use.
          </p>
        </div>

        {/* Data section */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
            <Trash2 size={15} color="var(--muted)" strokeWidth={1.8} />
            <span
              style={{
                fontSize: "11px",
                color: "var(--muted)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                fontFamily: "var(--font-inter)",
                fontWeight: 600,
              }}
            >
              Data
            </span>
          </div>

          <div
            style={{
              backgroundColor: "var(--navy-800)",
              borderRadius: "16px",
              padding: "20px",
              border: "1px solid rgba(255,255,255,0.05)",
              marginBottom: "12px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ fontSize: "14px", fontFamily: "var(--font-inter)", color: "var(--text-secondary)" }}>
                Confessions logged
              </span>
              <span style={{ fontSize: "14px", fontFamily: "var(--font-inter)", fontWeight: 600, color: "var(--text-primary)" }}>
                {mounted ? logCount : "—"}
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: "14px", fontFamily: "var(--font-inter)", color: "var(--text-secondary)" }}>
                Storage
              </span>
              <span style={{ fontSize: "14px", fontFamily: "var(--font-inter)", color: "var(--muted)" }}>
                Local only
              </span>
            </div>
          </div>

          <p
            style={{
              fontSize: "12px",
              color: "var(--muted)",
              fontFamily: "var(--font-inter)",
              lineHeight: "1.6",
              marginBottom: "16px",
            }}
          >
            All data is stored on this device only. Nothing is sent to a server.
            Your confession record is private.
          </p>

          <button
            onClick={handleClearData}
            style={{
              width: "100%",
              backgroundColor: clearConfirm ? "rgba(220,53,69,0.1)" : "var(--navy-800)",
              color: clearConfirm ? "#ff6b6b" : "var(--muted)",
              border: clearConfirm ? "1px solid rgba(220,53,69,0.3)" : "1px solid rgba(255,255,255,0.05)",
              borderRadius: "14px",
              padding: "16px",
              fontSize: "14px",
              fontFamily: "var(--font-inter)",
              cursor: "pointer",
              transition: "all 0.15s ease",
            }}
            onMouseLeave={() => setClearConfirm(false)}
          >
            {clearConfirm ? "Tap again to confirm — this cannot be undone" : "Clear all data"}
          </button>
        </div>

        {/* About */}
        <div
          style={{
            marginTop: "40px",
            textAlign: "center",
            paddingBottom: "8px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: "8px" }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="5.5" y="1" width="3" height="12" rx="1.5" fill="var(--muted)" fillOpacity="0.5" />
              <rect x="1" y="5" width="12" height="3" rx="1.5" fill="var(--muted)" fillOpacity="0.5" />
            </svg>
            <span style={{ fontFamily: "var(--font-lora)", fontSize: "16px", color: "var(--muted)" }}>
              Reconcile
            </span>
          </div>
          <p style={{ fontSize: "11px", color: "var(--muted)", fontFamily: "var(--font-inter)", opacity: 0.6 }}>
            Prototype v0.1 — May 2026
          </p>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
