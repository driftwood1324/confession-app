"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import BottomNav from "@/components/BottomNav";

type ExamineVersion = "quick" | "traditional" | "married";

interface CommandmentSection {
  commandment: string;
  number: number;
  questions: string[];
}

const TRADITIONAL: CommandmentSection[] = [
  {
    commandment: "I am the Lord your God; you shall have no other gods before me",
    number: 1,
    questions: [
      "Have I doubted or denied the existence of God?",
      "Have I placed money, comfort, or success before God?",
      "Have I neglected prayer — daily, or for extended periods?",
      "Have I practiced superstition, consulted horoscopes, or sought spiritual guidance outside the faith?",
      "Have I presumed on God's mercy, sinning willfully with the thought that I could simply confess later?",
    ],
  },
  {
    commandment: "You shall not take the name of the Lord your God in vain",
    number: 2,
    questions: [
      "Have I used God's name irreverently or as a curse?",
      "Have I taken an oath falsely or broken a solemn promise made before God?",
      "Have I spoken with contempt about sacred persons, places, or things?",
    ],
  },
  {
    commandment: "Remember to keep holy the Sabbath day",
    number: 3,
    questions: [
      "Have I missed Sunday Mass without a serious reason?",
      "Have I arrived late or left early from Mass without necessity?",
      "Have I allowed unnecessary work or business concerns to crowd out the Lord's Day?",
      "Have I set Sunday apart — or is it indistinguishable from any other day?",
    ],
  },
  {
    commandment: "Honor your father and your mother",
    number: 4,
    questions: [
      "Have I been disrespectful or hurtful to my parents?",
      "Have I neglected my duties to my spouse, children, or those in my care?",
      "Have I set a poor example for those who look to me for guidance?",
      "Have I failed to provide adequately — materially or spiritually — for my family?",
    ],
  },
  {
    commandment: "You shall not kill",
    number: 5,
    questions: [
      "Have I physically harmed another person?",
      "Have I harbored serious hatred, rage, or desire for revenge?",
      "Have I destroyed another's reputation through rash judgment or cruel words?",
      "Have I endangered my own health through recklessness, excess drinking, or drug use?",
      "Have I been complicit in serious harm to others?",
    ],
  },
  {
    commandment: "You shall not commit adultery",
    number: 6,
    questions: [
      "Have I been unfaithful to my spouse in thought or act?",
      "Have I viewed pornography?",
      "Have I engaged in sexual activity outside of marriage?",
      "Have I entertained lustful thoughts about another person?",
      "Have I been immodest in dress or action in a way intended to provoke lust?",
    ],
  },
  {
    commandment: "You shall not steal",
    number: 7,
    questions: [
      "Have I stolen — money, property, or time from an employer?",
      "Have I cheated, defrauded, or taken unfair advantage of anyone?",
      "Have I failed to make restitution when I was able to?",
      "Have I been wasteful with the resources God has given me?",
      "Have I been indifferent to the serious needs of others while living in comfort?",
    ],
  },
  {
    commandment: "You shall not bear false witness",
    number: 8,
    questions: [
      "Have I lied — directly or by misleading omission?",
      "Have I gossiped or spread rumors that damaged another's reputation?",
      "Have I flattered others dishonestly for personal gain?",
      "Have I failed to defend someone whose character was being unjustly attacked?",
    ],
  },
  {
    commandment: "You shall not covet your neighbor's wife",
    number: 9,
    questions: [
      "Have I deliberately entertained thoughts about another man's wife?",
      "Have I been jealous of another's family, home, or relationships?",
      "Have I allowed envy of others to fester rather than bringing it to God?",
    ],
  },
  {
    commandment: "You shall not covet your neighbor's goods",
    number: 10,
    questions: [
      "Have I been consumed by envy of what others have?",
      "Have I resented the good fortune of others?",
      "Have I been ungrateful for what God has given me?",
      "Have I made financial security or material success an idol?",
    ],
  },
];

const QUICK_CATEGORIES = [
  {
    title: "Toward God",
    questions: [
      "Have I neglected prayer or pushed God to the margins of my life?",
      "Have I missed Mass on Sundays or holy days without good reason?",
      "Have I used God's name carelessly or with contempt?",
    ],
  },
  {
    title: "Toward others",
    questions: [
      "Have I seriously harmed someone — physically, emotionally, or by my words?",
      "Have I been dishonest — in word, deed, or omission?",
      "Have I treated others with contempt, cruelty, or indifference?",
      "Have I failed in my duties to family or those who depend on me?",
    ],
  },
  {
    title: "Chastity",
    questions: [
      "Have I been unfaithful to my spouse or used another person for pleasure?",
      "Have I viewed pornography or entertained lustful thoughts?",
    ],
  },
  {
    title: "The interior life",
    questions: [
      "Have I harbored hatred, serious envy, or a desire for revenge?",
      "Have I given in to pride — refusing correction, treating myself as the measure of all things?",
      "Have I presumed on God's mercy, sinning with the thought that confession would fix it later?",
      "Is there an ongoing sin I have no real intention of changing?",
    ],
  },
];

const MARRIED_MAN = [
  {
    title: "As a husband",
    questions: [
      "Have I been faithful to my wife — in act and in thought?",
      "Have I viewed pornography or sought sexual gratification outside the covenant of marriage?",
      "Have I treated my wife with genuine respect, tenderness, and love — or used her for my own satisfaction without regard for her as a person?",
      "Have I failed to lead my family spiritually — neglecting prayer together, the sacraments, or my wife's formation?",
      "Have I been truly present to her emotionally, or checked out — distracted, withdrawn, unavailable?",
      "Have I pursued her, loved her sacrificially, or put my own comfort and desires first?",
    ],
  },
  {
    title: "As a father (or future father)",
    questions: [
      "Have I taken my vocation to fatherhood seriously — prayed about it, prepared for it, embraced it?",
      "Am I becoming the kind of man my children could look to as a model of Christian life?",
      "Have I been genuinely present — not just providing materially, but actually there?",
      "Have I prayed for the children God may give me, or let that responsibility slip from my mind?",
    ],
  },
  {
    title: "In work and provision",
    questions: [
      "Have I been honest in my professional dealings — or cut corners, misled, or taken what wasn't mine?",
      "Have I been diligent, or used work as an escape from harder responsibilities at home?",
      "Have I made money an idol — letting financial anxiety crowd out trust in God's providence?",
      "Have I been fair and just to those I work with or over?",
    ],
  },
  {
    title: "Interior life",
    questions: [
      "Have I been proud — refusing correction, treating myself as the measure of all things?",
      "Have I been quick to anger in my home — the one place I should be most patient and measured?",
      "Have I been slothful in prayer, letting days or weeks pass with no real interior life?",
      "Have I presumed on God's mercy — sinning deliberately with the thought that I can always confess?",
      "Is there a sin I keep confessing with no real intention of fighting it?",
    ],
  },
  {
    title: "Body and health",
    questions: [
      "Have I been intemperate with alcohol — drinking to excess, or using it to numb rather than enjoy?",
      "Have I treated my body as the temple it is, or abused it through neglect or recklessness?",
      "Have I been a faithful steward of my health — for the sake of my wife, my family, and the mission God has given me?",
    ],
  },
];

function MarriedManExamine() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {MARRIED_MAN.map((cat) => {
        const isOpen = expanded === cat.title;
        return (
          <div
            key={cat.title}
            style={{
              backgroundColor: "var(--navy-800)",
              borderRadius: "14px",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.05)",
              transition: "border-color 0.15s ease",
              ...(isOpen ? { borderColor: "rgba(201,169,110,0.2)" } : {}),
            }}
          >
            <button
              onClick={() => setExpanded(isOpen ? null : cat.title)}
              style={{
                width: "100%",
                backgroundColor: "transparent",
                border: "none",
                padding: "18px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                cursor: "pointer",
                color: "var(--text-primary)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-lora)",
                  fontSize: "17px",
                  fontWeight: 600,
                  color: isOpen ? "var(--gold-300)" : "var(--text-primary)",
                  transition: "color 0.15s ease",
                  textAlign: "left",
                }}
              >
                {cat.title}
              </span>
              {isOpen ? (
                <ChevronDown size={18} color="var(--gold-400)" />
              ) : (
                <ChevronRight size={18} color="var(--muted)" />
              )}
            </button>
            {isOpen && (
              <div style={{ padding: "0 20px 20px" }}>
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "16px" }}>
                  {cat.questions.map((q, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: "12px",
                        marginBottom: i < cat.questions.length - 1 ? "14px" : 0,
                      }}
                    >
                      <div
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          backgroundColor: "var(--gold-400)",
                          marginTop: "8px",
                          flexShrink: 0,
                          opacity: 0.6,
                        }}
                      />
                      <p
                        style={{
                          fontSize: "14px",
                          lineHeight: "1.65",
                          color: "var(--text-secondary)",
                          fontFamily: "var(--font-inter)",
                          margin: 0,
                        }}
                      >
                        {q}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function QuickExamine() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {QUICK_CATEGORIES.map((cat) => {
        const isOpen = expanded === cat.title;
        return (
          <div
            key={cat.title}
            style={{
              backgroundColor: "var(--navy-800)",
              borderRadius: "14px",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.05)",
              transition: "border-color 0.15s ease",
              ...(isOpen ? { borderColor: "rgba(201,169,110,0.2)" } : {}),
            }}
          >
            <button
              onClick={() => setExpanded(isOpen ? null : cat.title)}
              style={{
                width: "100%",
                backgroundColor: "transparent",
                border: "none",
                padding: "18px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                cursor: "pointer",
                color: "var(--text-primary)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-lora)",
                  fontSize: "17px",
                  fontWeight: 600,
                  color: isOpen ? "var(--gold-300)" : "var(--text-primary)",
                  transition: "color 0.15s ease",
                }}
              >
                {cat.title}
              </span>
              {isOpen ? (
                <ChevronDown size={18} color="var(--gold-400)" />
              ) : (
                <ChevronRight size={18} color="var(--muted)" />
              )}
            </button>
            {isOpen && (
              <div style={{ padding: "0 20px 20px" }}>
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "16px" }}>
                  {cat.questions.map((q, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: "12px",
                        marginBottom: i < cat.questions.length - 1 ? "14px" : 0,
                      }}
                    >
                      <div
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          backgroundColor: "var(--gold-400)",
                          marginTop: "8px",
                          flexShrink: 0,
                          opacity: 0.6,
                        }}
                      />
                      <p
                        style={{
                          fontSize: "14px",
                          lineHeight: "1.65",
                          color: "var(--text-secondary)",
                          fontFamily: "var(--font-inter)",
                          margin: 0,
                        }}
                      >
                        {q}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function TraditionalExamine() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {TRADITIONAL.map((section) => {
        const isOpen = expanded === section.number;
        return (
          <div
            key={section.number}
            style={{
              backgroundColor: "var(--navy-800)",
              borderRadius: "14px",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.05)",
              ...(isOpen ? { borderColor: "rgba(201,169,110,0.2)" } : {}),
            }}
          >
            <button
              onClick={() => setExpanded(isOpen ? null : section.number)}
              style={{
                width: "100%",
                backgroundColor: "transparent",
                border: "none",
                padding: "16px 20px",
                display: "flex",
                alignItems: "flex-start",
                gap: "14px",
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-lora)",
                  fontSize: "26px",
                  fontWeight: 700,
                  color: "var(--gold-400)",
                  lineHeight: 1,
                  flexShrink: 0,
                  marginTop: "2px",
                  opacity: 0.5,
                }}
              >
                {section.number}
              </span>
              <div style={{ flex: 1 }}>
                <p
                  style={{
                    fontFamily: "var(--font-lora)",
                    fontSize: "14px",
                    fontStyle: "italic",
                    color: isOpen ? "var(--gold-300)" : "var(--text-secondary)",
                    lineHeight: "1.5",
                    margin: 0,
                    transition: "color 0.15s ease",
                  }}
                >
                  {section.commandment}
                </p>
              </div>
              <div style={{ flexShrink: 0, marginTop: "2px" }}>
                {isOpen ? (
                  <ChevronDown size={16} color="var(--gold-400)" />
                ) : (
                  <ChevronRight size={16} color="var(--muted)" />
                )}
              </div>
            </button>
            {isOpen && (
              <div style={{ padding: "0 20px 20px 20px" }}>
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "16px" }}>
                  {section.questions.map((q, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: "12px",
                        marginBottom: i < section.questions.length - 1 ? "14px" : 0,
                      }}
                    >
                      <div
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          backgroundColor: "var(--gold-400)",
                          marginTop: "8px",
                          flexShrink: 0,
                          opacity: 0.6,
                        }}
                      />
                      <p
                        style={{
                          fontSize: "14px",
                          lineHeight: "1.65",
                          color: "var(--text-secondary)",
                          fontFamily: "var(--font-inter)",
                          margin: 0,
                        }}
                      >
                        {q}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function ExaminePage() {
  const [activeTab, setActiveTab] = useState<ExamineVersion>("quick");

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
          Examination of Conscience
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: "var(--muted)",
            fontFamily: "var(--font-inter)",
            margin: 0,
          }}
        >
          Reflect honestly before you go
        </p>
      </header>

      {/* Tab toggle */}
      <div style={{ paddingLeft: "28px", paddingRight: "28px", marginBottom: "20px" }}>
        <div
          style={{
            backgroundColor: "var(--navy-800)",
            borderRadius: "12px",
            padding: "4px",
            display: "flex",
            gap: "3px",
          }}
        >
          {(["quick", "traditional", "married"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                flex: 1,
                backgroundColor: activeTab === tab ? "var(--navy-700)" : "transparent",
                border: activeTab === tab ? "1px solid rgba(201,169,110,0.15)" : "1px solid transparent",
                borderRadius: "9px",
                padding: "9px 4px",
                fontSize: "11px",
                fontFamily: "var(--font-inter)",
                fontWeight: 600,
                color: activeTab === tab ? "var(--gold-300)" : "var(--muted)",
                cursor: "pointer",
                letterSpacing: "0.01em",
                transition: "all 0.15s ease",
                lineHeight: 1.3,
              }}
            >
              {tab === "quick" ? "Quick" : tab === "traditional" ? "Traditional" : "Married Man"}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main style={{ paddingLeft: "28px", paddingRight: "28px", paddingBottom: "120px" }}>
        {activeTab === "quick" && (
          <div style={{ marginBottom: "20px" }}>
            <p
              style={{
                fontSize: "13px",
                color: "var(--muted)",
                fontFamily: "var(--font-inter)",
                fontStyle: "italic",
                marginBottom: "16px",
                lineHeight: "1.6",
              }}
            >
              A focused examination. Tap each area to expand.
            </p>
            <QuickExamine />
          </div>
        )}

        {activeTab === "traditional" && (
          <div style={{ marginBottom: "20px" }}>
            <p
              style={{
                fontSize: "13px",
                color: "var(--muted)",
                fontFamily: "var(--font-inter)",
                fontStyle: "italic",
                marginBottom: "16px",
                lineHeight: "1.6",
              }}
            >
              A thorough examination based on the Ten Commandments. Tap to expand each.
            </p>
            <TraditionalExamine />
          </div>
        )}

        {activeTab === "married" && (
          <div style={{ marginBottom: "20px" }}>
            <p
              style={{
                fontSize: "13px",
                color: "var(--muted)",
                fontFamily: "var(--font-inter)",
                fontStyle: "italic",
                marginBottom: "16px",
                lineHeight: "1.6",
              }}
            >
              An examination for a married Catholic man. Be honest — vague self-assessments help no one.
            </p>
            <MarriedManExamine />
          </div>
        )}

        {/* Closing note */}
        <div
          style={{
            backgroundColor: "var(--navy-800)",
            borderRadius: "14px",
            padding: "20px",
            border: "1px solid rgba(201,169,110,0.1)",
            marginTop: "8px",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-lora)",
              fontSize: "14px",
              fontStyle: "italic",
              color: "var(--text-secondary)",
              lineHeight: "1.7",
              margin: 0,
              textAlign: "center",
            }}
          >
            &ldquo;Be not anxious to find many sins. God does not demand quantity
            but sincerity.&rdquo;
          </p>
          <p
            style={{
              fontSize: "11px",
              color: "var(--muted)",
              fontFamily: "var(--font-inter)",
              textAlign: "center",
              marginTop: "10px",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            — St. Josemaría Escrivá
          </p>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
