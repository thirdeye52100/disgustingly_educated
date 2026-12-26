import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Bot,
  CheckCircle2,
  ChevronRight,
  Lock,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import { GRC_BOOTCAMP_MODULES, GRC_COMPLETED_ISC2_ARCHIVE } from '../data/grcData';
import { useDailyReps } from '../context/DailyRepsContext';
import { AnnotatableContainer, HighlightedParagraph } from '../components/AnnotatableText';
import { InPillTutorDrawer } from '../components/InPillTutorDrawer';
import { speakText } from '../utils/speech';
import type { GrcSession } from '../types';

const InteractiveGrcDiagram: React.FC<{ type: GrcSession['diagramType'] }> = ({ type }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const diagramSpecs: Record<
    GrcSession['diagramType'],
    { title: string; nodes: { label: string; badge: string; detail: string }[] }
  > = {
    'policy-hierarchy': {
      title: 'Interactive Governance Hierarchy (Tap Any Tier)',
      nodes: [
        {
          label: '1. Enterprise Security Policy',
          badge: 'MANDATORY · Executive Intent',
          detail: 'Signed by Board/CEO/CISO. Technology-agnostic "what & why" enduring 1–3 years (e.g., "All confidential data must be protected against unauthorized disclosure").',
        },
        {
          label: '2. Security Standard / Baseline',
          badge: 'MANDATORY · Measurable Rule',
          detail: 'Quantifiable, auditable parameters enforcing policy (e.g., "AES-256 at rest, TLS 1.3 in transit, FIDO2 MFA, Critical CVEs >= 9.0 patched within 14 days").',
        },
        {
          label: '3. Operational Procedure (SOP)',
          badge: 'MANDATORY · Step-by-Step How',
          detail: 'Exact numbered runbook executed by analysts/engineers (e.g., "12-step Okta + AWS IAM offboarding checklist upon Workday termination webhook").',
        },
        {
          label: '4. Security Guideline',
          badge: 'ADVISORY · Discretionary',
          detail: 'Recommended tips and flexible best practices where no binding standard mandates a single method.',
        },
      ],
    },
    'cia-triad': {
      title: 'Interactive CIA Triad & Failure Modes (Tap Pillar)',
      nodes: [
        {
          label: 'Confidentiality',
          badge: 'Prevent Disclosure',
          detail: 'Violated by exfiltration, eavesdropping, public S3 buckets. Controls: AES-256, TLS 1.3, RBAC least privilege, data classification.',
        },
        {
          label: 'Integrity',
          badge: 'Prevent Unauthorized Change',
          detail: 'Violated by altered wire routing tables, tampered binaries, unauthorized GL journal entries. Controls: SHA-256 hashes, digital signatures, Segregation of Duties.',
        },
        {
          label: 'Availability',
          badge: 'Ensure Timely Access',
          detail: 'Violated by DDoS, ransomware encryption, hardware/power failure. Controls: Multi-AZ failover, immutable offline backups, tested RTO/RPO.',
        },
      ],
    },
    'risk-matrix': {
      title: 'Interactive Quantitative & Treatment Pipeline (Tap Stage)',
      nodes: [
        {
          label: 'Inherent Exposure (SLE = AV × EF)',
          badge: 'Single Event Loss',
          detail: 'Calculate single-incident financial impact before controls by multiplying Asset Value (AV) by Exposure Factor (EF %).',
        },
        {
          label: 'Annualized Loss (ALE = SLE × ARO)',
          badge: 'Annual Baseline',
          detail: 'Multiply SLE by Annualized Rate of Occurrence (events/year) to determine maximum rational annual control budget.',
        },
        {
          label: '4 Risk Treatments',
          badge: 'Mitigate · Avoid · Transfer · Accept',
          detail: 'Apply controls (Mitigate), exit activity (Avoid), insure/contract (Transfer financial loss—never statutory accountability!), or get executive sign-off (Accept residual risk <= Appetite).',
        },
      ],
    },
    'control-grid': {
      title: 'Interactive 3 × 5 Control Matrix (Tap Coordinate)',
      nodes: [
        {
          label: 'Administrative / Managerial',
          badge: 'People & Policy',
          detail: 'Preventive: SoD policy, pre-hire screening. Detective: Quarterly User Access Reviews, mandatory vacations. Corrective: Disciplinary sanctions & updated SOPs.',
        },
        {
          label: 'Technical / Logical',
          badge: 'Hardware, Software, Crypto',
          detail: 'Preventive: FIDO2 MFA, IAM deny policies, firewall ACLs. Detective: SIEM alerts, FIM integrity hashes. Corrective: Automated snapshot restore, EDR quarantine.',
        },
        {
          label: 'Physical',
          badge: 'Tangible Perimeter',
          detail: 'Preventive: Mantrap turnstiles, biometric server cages. Detective: CCTV motion logs, water-leak sensors. Corrective: Fire suppression & badge replacement.',
        },
        {
          label: 'Compensating Control',
          badge: 'Equivalent Alternative',
          detail: 'When legacy constraints block a primary control, layer alternative safeguards (e.g., isolated VLAN + MFA jump host + session recording) with an expiration date.',
        },
      ],
    },
    'policy-lifecycle': {
      title: 'Interactive Policy & Exception Lifecycle (Tap Phase)',
      nodes: [
        {
          label: '1. Draft & Stakeholder Alignment',
          badge: 'Custodian + Legal/HR/IT',
          detail: 'GRC custodian drafts clear "must/shall" policy aligned with operational reality so teams don’t immediately violate shelfware.',
        },
        {
          label: '2. Executive Ratification & Attestation',
          badge: 'Accountable Owner Sign-Off',
          detail: 'C-suite/VP Policy Owner signs into force; workforce completes tracked annual read-and-acknowledge attestation.',
        },
        {
          label: '3. Time-Bound Exception Governance',
          badge: 'Compensating + Expiration Date',
          detail: 'Deviations require documented business need, compensating controls, Risk Owner signature, and mandatory 90–180 day expiration.',
        },
        {
          label: '4. Annual Review / Sunset',
          badge: 'Version Control',
          detail: 'Re-reviewed at least annually or after major regulatory/incident triggers.',
        },
      ],
    },
    'framework-map': {
      title: '"Test Once, Comply Many" Crosswalk (Tap Mapping)',
      nodes: [
        {
          label: 'Unified Internal Control Objective',
          badge: '1 Evidence Package',
          detail: 'Example: "Enforce phishing-resistant MFA for all workforce and privileged administrative accounts."',
        },
        {
          label: 'NIST CSF 2.0 & SP 800-53 Rev 5',
          badge: 'PR.AA-03 · IA-2(1) / IA-2(2)',
          detail: 'Satisfies US federal/FISMA identification & authentication baselines for network and non-privileged access.',
        },
        {
          label: 'ISO/IEC 27001:2022 & CIS v8',
          badge: 'Annex A 8.5 · CIS 6.3 / 6.5',
          detail: 'Maps directly to ISO Statement of Applicability (Secure Authentication) and CIS Implementation Group 1.',
        },
      ],
    },
    'audit-trail': {
      title: 'IT Audit Walkthrough-to-Conclusion Pipeline (Tap Step)',
      nodes: [
        {
          label: '1. Test of Design (Sample of 1)',
          badge: 'Walkthrough / SOC Type I',
          detail: 'Trace 1 transaction end-to-end via inquiry, observation, and config inspection to verify design suitability.',
        },
        {
          label: '2. Validate Population (IPE)',
          badge: 'Completeness & Accuracy',
          detail: 'Confirm query parameters and row counts so management’s ticket/user export didn’t filter out failures.',
        },
        {
          label: '3. Test Operating Effectiveness (ToOE)',
          badge: 'Period Sample / SOC Type II',
          detail: 'Inspect representative sample across the 6–12 month audit window (e.g., 25 leavers, 4 quarterly UARs).',
        },
        {
          label: '4. 5 Cs Finding & Action Plan',
          badge: 'Criteria · Condition · Cause · Effect · CAP',
          detail: 'Document exceptions transparently with root cause, actual log exposure check, owner, and remediation due date.',
        },
      ],
    },
  };

  const spec = diagramSpecs[type];

  return (
    <div className="desk-card my-4 rounded-xl p-4">
      <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent-burgundy)]">
        {spec.title}
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {spec.nodes.map((node, idx) => {
          const active = selectedIdx === idx;
          return (
            <button
              key={node.label}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`rounded-lg border p-3 text-left transition ${
                active
                  ? 'border-[var(--accent-burgundy)] bg-[var(--bg-elevated)] shadow-sm ring-1 ring-[var(--accent-burgundy)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="font-mono-code text-[10px] font-semibold text-[var(--accent-gold-deep)]">
                {node.badge}
              </div>
              <div className="mt-1 text-xs font-bold text-[var(--text-primary)]">{node.label}</div>
            </button>
          );
        })}
      </div>
      <div className="mt-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs leading-relaxed text-[var(--text-primary)]">
        <strong className="text-[var(--accent-burgundy)]">{spec.nodes[selectedIdx]?.label}: </strong>
        {spec.nodes[selectedIdx]?.detail}
      </div>
    </div>
  );
};

export const GrcPill: React.FC = () => {
  const {
    progress,
    setProgress,
    annotations,
    addAnnotation,
    recordCompletedRep,
    todaysCompletedPills,
  } = useDailyReps();

  const [tutorOpen, setTutorOpen] = useState(false);
  const [showIsc2Archive, setShowIsc2Archive] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [reviewSessId, setReviewSessId] = useState<string | null>(null);

  const flatSessions = useMemo(() => {
    return GRC_BOOTCAMP_MODULES.flatMap((mod) =>
      mod.sessions.map((sess) => ({ mod, sess }))
    );
  }, []);

  // Strict in-pill sequencing: session N+1 is unlocked only once session N is completed.
  // (This is the only GRC lock left — it never affects pills 02–07.)
  const isSessionUnlocked = (sessId: string) => {
    const idx = flatSessions.findIndex((p) => p.sess.id === sessId);
    if (idx < 0) return false;
    if (idx === 0) return true;
    const prevSessId = flatSessions[idx - 1].sess.id;
    return (
      progress.completedGrcSessionIds.includes(sessId) ||
      progress.completedGrcSessionIds.includes(prevSessId)
    );
  };

  /** First session not yet completed whose predecessor is complete (the sequential frontier). */
  const frontierPair = useMemo(() => {
    return (
      flatSessions.find((p) => !progress.completedGrcSessionIds.includes(p.sess.id)) ||
      flatSessions[flatSessions.length - 1]
    );
  }, [flatSessions, progress.completedGrcSessionIds]);

  const currentPair = useMemo(() => {
    // After a pass, keep the just-graded session on screen (it is completed, so unlocked)
    // until the learner explicitly continues — otherwise the next quiz would render pre-graded.
    const pinned = reviewSessId ? flatSessions.find((p) => p.sess.id === reviewSessId) : undefined;
    if (pinned) return pinned;
    const requested = flatSessions.find((p) => p.sess.id === progress.activeGrcSessionId);
    // Never render a session that is still sequentially locked; fall back to the frontier.
    if (requested && isSessionUnlocked(requested.sess.id)) return requested;
    return frontierPair;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flatSessions, reviewSessId, progress.activeGrcSessionId, progress.completedGrcSessionIds, frontierPair]);

  const { mod: activeMod, sess: activeSess } = currentPair;

  const sessionAnnotations = useMemo(
    () => annotations.filter((a) => a.pillId === 'grc' && a.sourceId === activeSess.id),
    [annotations, activeSess.id]
  );

  const scoreInfo = useMemo(() => {
    const total = activeSess.quiz.length;
    let correct = 0;
    for (const q of activeSess.quiz) {
      if (answers[q.id] === q.answerIndex) correct += 1;
    }
    return {
      correct,
      total,
      pct: total ? Math.round((correct / total) * 100) : 0,
    };
  }, [activeSess.quiz, answers]);

  const handleSelectSession = (modId: string, sessId: string) => {
    if (!isSessionUnlocked(sessId)) return;
    setProgress((prev) => ({
      ...prev,
      activeGrcModuleId: modId,
      activeGrcSessionId: sessId,
    }));
    setAnswers({});
    setSubmitted(false);
    setReviewSessId(null);
  };

  const handleGradeQuiz = () => {
    setSubmitted(true);
    // Only a >= 80% pass completes the session, logs the rep (streak + Friday Synthesis pool),
    // clears any GRC carry-over, and unlocks the next session.
    if (scoreInfo.pct >= 80) {
      setReviewSessId(activeSess.id);
      setProgress((prev) => {
        const completed = prev.completedGrcSessionIds.includes(activeSess.id)
          ? prev.completedGrcSessionIds
          : [...prev.completedGrcSessionIds, activeSess.id];
        const nextPair =
          flatSessions.find((p) => !completed.includes(p.sess.id)) ||
          flatSessions[flatSessions.length - 1];
        return {
          ...prev,
          completedGrcSessionIds: completed,
          activeGrcModuleId: nextPair.mod.id,
          activeGrcSessionId: nextPair.sess.id,
        };
      });

      recordCompletedRep({
        pillId: 'grc',
        itemId: activeSess.id,
        title: `${activeMod.title} — ${activeSess.title}`,
        scorePct: scoreInfo.pct,
        quizPoolQuestions: activeSess.quiz,
      });
    }
  };

  const advanceToCurrentUnlocked = () => {
    setAnswers({});
    setSubmitted(false);
    setReviewSessId(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[18.5rem_1fr]">
      {/* Left Bootcamp Syllabus Rail */}
      <aside className="no-print space-y-4">
        <div className="desk-sheet rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-burgundy)]">
              Pill 01 · Core Trio
            </span>
            <span className="font-mono-code text-xs font-semibold text-[var(--text-muted)]">
              {progress.completedGrcSessionIds.length}/{flatSessions.length} Passed
            </span>
          </div>
          <h2 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
            14-Module GRC Bootcamp
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            ISC2 CC → Security+ / CISA / CRISC. Ordered track; ≥ 80% unlocks next session.
          </p>

          <div className="mt-3 max-h-[28rem] space-y-1.5 overflow-y-auto pr-1">
            {GRC_BOOTCAMP_MODULES.map((m) => (
              <div key={m.id} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2">
                <div className="text-[11px] font-bold text-[var(--text-primary)]">{m.title}</div>
                <div className="mt-1 space-y-1">
                  {m.sessions.map((s) => {
                    const completed = progress.completedGrcSessionIds.includes(s.id);
                    const unlocked = isSessionUnlocked(s.id);
                    const isCurrent = s.id === activeSess.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        disabled={!unlocked}
                        onClick={() => handleSelectSession(m.id, s.id)}
                        className={`flex w-full items-center justify-between gap-2 rounded px-2 py-1.5 text-left text-[11px] transition ${
                          isCurrent
                            ? 'bg-[var(--accent-burgundy)] font-semibold text-white'
                            : unlocked
                            ? 'hover:bg-[var(--bg-surface)] text-[var(--text-primary)]'
                            : 'cursor-not-allowed opacity-50 text-[var(--text-muted)]'
                        }`}
                      >
                        <span className="line-clamp-1">{s.title}</span>
                        {completed ? (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" />
                        ) : !unlocked ? (
                          <Lock className="h-3 w-3 shrink-0" />
                        ) : (
                          <ChevronRight className="h-3 w-3 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowIsc2Archive((v) => !v)}
            className="mt-3 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-left text-[11px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent-burgundy)]"
          >
            {showIsc2Archive ? 'Hide' : 'View'} Early ISC2 CC Archive (15 Sessions)
          </button>
          {showIsc2Archive && (
            <ul className="mt-2 max-h-44 space-y-1 overflow-y-auto rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2 text-[11px] text-[var(--text-muted)]">
              {GRC_COMPLETED_ISC2_ARCHIVE.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          )}
        </div>
      </aside>

      {/* Main Study Sheet */}
      <div className="space-y-6">
        <section className="desk-sheet rounded-xl p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-code rounded bg-[var(--accent-burgundy-tint)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-burgundy)]">
                  {activeMod.certAlignment}
                </span>
                <span className="font-mono-code text-xs text-[var(--text-muted)]">
                  ~{activeSess.durationMin} min study rep
                </span>
                {todaysCompletedPills.has('grc') && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-success)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-success)]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    GRC Passed Today (≥ 80%)
                  </span>
                )}
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {activeMod.title}
              </h2>
              <p className="mt-0.5 text-sm font-semibold text-[var(--accent-burgundy)]">
                {activeSess.title}
              </p>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  speakText(
                    `${activeSess.title}. ${activeSess.sections.map((s) => `${s.heading}. ${s.body}`).join(' ')}`,
                    'en-US',
                    0.98
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-burgundy)]"
              >
                <Volume2 className="h-3.5 w-3.5 text-[var(--accent-burgundy)]" />
                Read Lesson Aloud
              </button>
              <button
                type="button"
                id="btn-open-grc-tutor"
                onClick={() => setTutorOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--bg-header)] px-3.5 py-1.5 text-xs font-semibold text-[#F7F3EB] hover:bg-[#382623]"
              >
                <Bot className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                In-Pill GRC Tutor
              </button>
            </div>
          </div>

          <p className="mt-3 text-xs italic text-[var(--text-muted)]">
            Tip: Highlight any technical clause or control rule below to tag <code className="font-mono-code">Control</code> and save to your Margin Notes drawer.
          </p>

          <AnnotatableContainer
            pillId="grc"
            sourceId={activeSess.id}
            sourceTitle={`${activeMod.title} · ${activeSess.title}`}
            defaultTag="Control"
            annotations={sessionAnnotations}
            onAddAnnotation={addAnnotation}
            className="mt-5 space-y-5"
          >
            {activeSess.sections.map((sec) => (
              <div key={sec.heading} className="space-y-2">
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {sec.heading}
                </h3>
                <HighlightedParagraph
                  text={sec.body}
                  annotations={sessionAnnotations}
                  className="text-sm leading-relaxed text-[var(--text-primary)]"
                />
                {sec.callout && (
                  <div className="rounded-lg border-l-4 border-l-[var(--accent-gold)] bg-[var(--bg-surface)] p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                    {sec.callout}
                  </div>
                )}
              </div>
            ))}
          </AnnotatableContainer>

          <InteractiveGrcDiagram type={activeSess.diagramType} />

          {/* Terms Bank */}
          <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold text-[var(--text-primary)]">
              <BookOpen className="h-4 w-4 text-[var(--accent-burgundy)]" />
              Session Terms & Control Citations Bank
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {activeSess.terms.map((t) => (
                <div key={t.term} className="desk-card rounded-lg p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--text-primary)]">{t.term}</span>
                    {t.controlRef && (
                      <span className="font-mono-code rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent-burgundy)]">
                        {t.controlRef}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {t.definition}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* >= 80% Comprehension Check (completes session & unlocks the next one) */}
        <section className="desk-sheet rounded-xl p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
            <div>
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                GRC Retention Check ({activeSess.quiz.length} Questions)
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Score ≥ 80% to log today’s GRC rep (counts toward your streak, Core Trio shield, and Friday Synthesis), clear any GRC carry-over, and unlock the next bootcamp session. Other pills are never locked behind GRC.
              </p>
            </div>
            <span className="font-mono-code rounded-md bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-burgundy)]">
              Required: ≥ 80%
            </span>
          </div>

          <div className="mt-4 space-y-4">
            {activeSess.quiz.map((q, idx) => (
              <div key={q.id} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  <span className="font-mono-code mr-2 text-xs text-[var(--accent-burgundy)]">
                    0{idx + 1}.
                  </span>
                  {q.prompt}
                </p>
                <div className="mt-3 space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = answers[q.id] === optIdx;
                    const isCorrect = q.answerIndex === optIdx;
                    let cls = 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]';
                    if (submitted) {
                      if (isCorrect) cls = 'border-[#2E7D56] bg-[var(--bg-success)]';
                      else if (selected) cls = 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy-tint)]';
                    } else if (selected) {
                      cls = 'border-[var(--accent-burgundy)] bg-[var(--accent-burgundy-tint)]';
                    }
                    return (
                      <label
                        key={optIdx}
                        className={`flex cursor-pointer items-start gap-2.5 rounded-md border p-2.5 text-xs transition ${cls}`}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          checked={selected}
                          onChange={() => {
                            if (submitted) setSubmitted(false);
                            setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                          }}
                          className="mt-0.5"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
                {submitted && (
                  <p className="mt-2.5 rounded bg-[var(--bg-surface)] p-2.5 text-xs text-[var(--text-muted)]">
                    <strong>Auditor Rationale:</strong> {q.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
            {submitted ? (
              <div className="flex items-center gap-2 text-sm font-bold">
                <Award
                  className={`h-5 w-5 ${
                    scoreInfo.pct >= 80 ? 'text-[var(--ink-success)]' : 'text-[var(--accent-burgundy)]'
                  }`}
                />
                <span>
                  Result: {scoreInfo.correct}/{scoreInfo.total} ({scoreInfo.pct}%) —{' '}
                  {scoreInfo.pct >= 80
                    ? 'Passed! Rep logged & next session unlocked.'
                    : 'Below 80% threshold. Review rationales or ask the In-Pill Tutor and retry.'}
                </span>
              </div>
            ) : (
              <span className="text-xs text-[var(--text-muted)]">
                Answered {Object.keys(answers).length} of {activeSess.quiz.length}
              </span>
            )}

            <div className="flex items-center gap-2">
              {submitted && scoreInfo.pct >= 80 && (
                <button
                  type="button"
                  onClick={advanceToCurrentUnlocked}
                  className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-burgundy)]"
                >
                  Continue to Next Session →
                </button>
              )}
              <button
                type="button"
                id="btn-submit-grc-quiz"
                disabled={Object.keys(answers).length < activeSess.quiz.length}
                onClick={handleGradeQuiz}
                className="rounded-md bg-[var(--accent-burgundy)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-burgundy-hover)] disabled:opacity-40"
              >
                Verify GRC Retention (≥ 80%)
              </button>
            </div>
          </div>
        </section>
      </div>

      <InPillTutorDrawer
        open={tutorOpen}
        onClose={() => setTutorOpen(false)}
        domainTitle="GRC Bootcamp"
        contextSummary={`${activeMod.title} — ${activeSess.title}: ${activeSess.summary}`}
        suggestedPrompts={[
          'Due Diligence vs. Due Care?',
          'Policy vs. Standard vs. Guideline?',
          'Preventive vs. Detective vs. Compensating?',
          'How do I calculate SLE & ALE?',
          'SOC 1 vs. SOC 2 Type II?',
        ]}
        rules={activeSess.socraticHints}
      />
    </div>
  );
};
