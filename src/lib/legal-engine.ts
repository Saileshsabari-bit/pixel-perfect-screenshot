export type Jurisdiction = 'India' | 'EU' | 'USA';
export type RuleKind = 'erasure' | 'retention' | 'breach' | 'security' | 'storage' | 'exception';
export interface Provision {
  id: string; title: string; document: string; section: string; jurisdiction: Jurisdiction;
  kind: RuleKind; value: number | null; text: string; verified: boolean; sample: boolean;
  sourceUrl: string; checkedAt: string; version: number;
}
export interface FeatureInput { product: string; description: string; industry: string; jurisdictions: Jurisdiction[] }
export interface Conflict {
  id: string; a: Provision; b: Provision; severity: 'High' | 'Medium'; explanation: string;
  affected: string; resolution: string; status: 'Needs legal review';
}
export interface Analysis {
  id: string; input: FeatureInput; createdAt: string; demo: boolean; evidence: Provision[];
  conflicts: Conflict[]; gaps: string[]; deadlineHours: number | null;
  requirements: string[]; solutions: { title: string; detail: string; sourceIds: string[] }[];
  corpusVersion: string;
}
export const DISCLAIMER = 'This platform produces compliance-engineering drafts and does not provide formal legal counsel.';
export const agents = [
  { id: 'research', name: 'Research Agent', role: 'Evidence & source retrieval' },
  { id: 'analysis', name: 'Analysis Agent', role: 'Obligation mapping' },
  { id: 'conflict', name: 'Conflict Agent', role: 'Cross-framework review' },
  { id: 'solution', name: 'Solution Agent', role: 'Compliance engineering' },
  { id: 'architecture', name: 'Architecture Agent', role: 'System & policy design' },
  { id: 'update', name: 'Update Agent', role: 'Regulatory re-evaluation' },
] as const;
export type AgentId = (typeof agents)[number]['id'];
export type AgentStatus = 'Ready' | 'Running' | 'Completed';

// Curated structured rules, not AI inference or a statutory interpretation engine.
export function analyzeFeature(input: FeatureInput, corpus: Provision[], id = 'analysis', createdAt = new Date().toISOString(), demo = false): Analysis {
  const evidence = corpus.filter(p => input.jurisdictions.includes(p.jurisdiction)).map(p => ({ ...p }));
  const erasures = evidence.filter(p => p.kind === 'erasure');
  const retentions = evidence.filter(p => p.kind === 'retention');
  const conflicts: Conflict[] = [];
  for (const a of retentions) {
    const b = erasures.find(p => p.jurisdiction !== a.jurisdiction) ?? erasures[0];
    if (!b) continue;
    conflicts.push({ id: `${a.id}-${b.id}`, a, b, severity: 'High', status: 'Needs legal review',
      explanation: `${a.title} and ${b.title} may create a retention/erasure tension if they apply to the same identifiable records. ${!a.verified || !b.verified ? 'At least one requirement is UNVERIFIED sample data; no established statutory contradiction is asserted.' : 'Applicability, legal bases, and statutory exceptions require counsel review.'}`,
      affected: 'Identifiable record retention, deletion requests, backups, and audit trails.',
      resolution: 'Separate records by purpose; verify any retention obligation and applicable erasure exceptions. Erase eligible data without undue delay. A legal hold is not a blanket exemption, and encryption is not erasure.' });
  }
  const gaps = input.jurisdictions.filter(j => !evidence.some(p => p.jurisdiction === j && p.verified)).map(j => `${j}: no verified statutory source in this corpus. Local-law conclusions remain UNVERIFIED.`);
  if (!evidence.length) gaps.push('No relevant evidence found. Add source material before treating any legal finding as established.');
  const breachRules = evidence.filter(p => p.kind === 'breach' && p.value !== null);
  const deadlineHours = breachRules.reduce<number | null>((min, p) => p.value === null ? min : min === null ? p.value : Math.min(min, p.value), null);
  const requirements = evidence.map(p => {
    const prefix = p.verified ? 'Verified source — draft interpretation' : 'UNVERIFIED simulated requirement';
    const detail: Record<RuleKind,string> = {
      erasure: 'Preserve erasure rights, evaluate applicable grounds and exceptions, and erase eligible personal data without undue delay. A sample review window never overrides a statutory duty.',
      retention: `Demonstration retention: ${p.value ?? 'unspecified'} days; enforce only after a lawful basis is verified. Do not retain all personal data by default.`,
      breach: `Notify the competent authority without undue delay, where feasible within ${p.value ?? 'the source-defined'} hours of awareness, subject to the source’s risk exception. Record reasons for delay.`,
      security: 'Implement proportionate security, restricted access, encryption where appropriate, resilience, and effectiveness testing.',
      storage: 'Retain identifiable data no longer than necessary, subject to the source’s specific safeguards and exceptions.',
      exception: 'Assess the specific statutory erasure exceptions individually; do not treat them as automatic permission to retain.',
    };
    return `${prefix} [${p.id}]: ${detail[p.kind]}`;
  });
  const ids = (kind: RuleKind) => evidence.filter(p => p.kind === kind).map(p => p.id);
  const solutions = [
    { title: 'Purpose-separated data storage', detail: 'Partition operational personal data from minimum necessary audit records. Use jurisdiction-aware stores only after transfer and localisation rules are verified; no location requirement is inferred from this corpus.', sourceIds: [...ids('storage'), ...ids('retention')] },
    { title: 'Least-privilege access', detail: 'Use role-based access, service identities, MFA for privileged users, and approvals for exceptional access. Limit audit access to authorised reviewers.', sourceIds: ids('security') },
    { title: 'Encryption & key management', detail: 'Use TLS in transit and managed encryption at rest with rotation and scoped keys. Encryption does not satisfy erasure by itself and does not resolve legal contradictions.', sourceIds: ids('security') },
    { title: 'Erasure & privacy safeguards', detail: 'Build a rights-request queue, verify requesters proportionately, record the legal basis for any exception, and propagate eligible deletion to processors and backups. Avoid personal data in immutable logs.', sourceIds: [...ids('erasure'), ...ids('exception')] },
    { title: 'Auditable incident response', detail: deadlineHours === null ? 'Create an awareness timestamp, incident triage, escalation, and authority-notification workflow. No verified local deadline is available; obtain counsel confirmation.' : `Start the incident clock at awareness. Escalate immediately and plan notification without undue delay, where feasible within ${deadlineHours} hours. Retain risk assessments and reasons for any delay.`, sourceIds: ids('breach') },
  ];
  return { id, input: { ...input, jurisdictions: [...input.jurisdictions] }, createdAt, demo, evidence, conflicts, gaps, deadlineHours, requirements, solutions, corpusVersion: evidence.map(p => `${p.id}:${p.version}`).join('|') };
}

export function editProvision(original: Provision, patch: Pick<Provision,'title'|'text'|'kind'|'value'>): Provision {
  // User edits cannot inherit an official source's verified status.
  return { ...original, ...patch, verified: false, sample: true, checkedAt: '', sourceUrl: '', document: 'User-edited demonstration policy — not verified legislation', version: original.version + 1 };
}
export interface AmendmentResult { before: Analysis; after: Analysis; changed: string[]; amendedCorpus: Provision[]; affected: string[] }
export function simulateAmendment(target: Provision, text: string, value: number | null, corpus: Provision[], analyses: Analysis[]): AmendmentResult | null {
  const affected = analyses.filter(a => a.input.jurisdictions.includes(target.jurisdiction));
  const before = affected[0];
  if (!before) return null;
  const amended: Provision = { ...target, id: target.verified ? `${target.id}-simulation` : target.id, text, value, verified: false, sample: true, document: 'Simulated amendment — not enacted law', section: `Simulation of ${target.section}`, sourceUrl: '', checkedAt: '', version: target.version + 1 };
  // Verified statutory baselines stay in force even in a fictional amendment scenario.
  const amendedCorpus = target.verified ? [...corpus.filter(p => p.id !== amended.id), amended] : corpus.map(p => p.id === target.id ? amended : p);
  const after = analyzeFeature(before.input, amendedCorpus, before.id, before.createdAt, before.demo);
  const changed = [
    `${target.title}: ${target.value === null ? 'source text' : `${target.value} ${target.kind === 'breach' ? 'hours' : 'days'}`} → ${value === null ? 'amended source text' : `${value} ${target.kind === 'breach' ? 'hours' : 'days'}`} (simulated).`,
    `Incident response: ${before.deadlineHours === null ? 'no verified deadline' : `${before.deadlineHours} hours`} → ${after.deadlineHours === null ? 'no verified deadline' : `${after.deadlineHours} hours`}.`,
    'Re-review the changed source and related obligations; all conflicts remain subject to legal review.',
  ];
  if (target.verified) changed.push('The verified statutory baseline is preserved. A simulated amendment cannot waive mandatory rights or relax an existing notification deadline.');
  return { before, after, changed, amendedCorpus, affected: affected.map(a => a.id) };
}
export function agentFinding(id: AgentId, a: Analysis): string {
  switch (id) {
    case 'research': return `${a.evidence.length} relevant provisions retrieved; ${a.evidence.filter(p => p.verified).length} verified against an official source. Exact excerpts are attached in Legal evidence.`;
    case 'analysis': return `${a.requirements.length} draft obligations mapped from structured corpus rules. ${a.gaps.length} jurisdiction evidence gaps require review.`;
    case 'conflict': return `${a.conflicts.length} potential retention/erasure tensions identified; applicability and legal bases are not established automatically.`;
    case 'solution': return `${a.solutions.length} engineering safeguards drafted. No technical control alone resolves a legal conflict.`;
    case 'architecture': return 'Purpose-separated storage, rights handling, access controls, and incident response mapped to source IDs. Policy draft is ready.';
    case 'update': return 'Source versions recorded. Amendment scenarios can re-evaluate affected analyses while retaining mandatory statutory safeguards.';
  }
}
export function policyMarkdown(a: Analysis): string {
  return `# ${a.input.product} — Compliance-engineering policy draft\n\n${DISCLAIMER}\n\nMode: transparent rule-based demonstration; not AI inference.\nIndustry: ${a.input.industry}\nJurisdictions: ${a.input.jurisdictions.join(', ')}\nFeature: ${a.input.description}\n\n## Source-based draft requirements\n${a.requirements.map(r => `- ${r}`).join('\n')}\n\n## Engineering controls\n${a.solutions.map(s => `### ${s.title}\n${s.detail}\nSource IDs: ${s.sourceIds.join(', ') || 'Engineering recommendation; no statutory source in corpus.'}`).join('\n\n')}\n\n## Unresolved legal gaps\n${a.gaps.join('\n') || 'Applicability and interpretation still require legal review.'}\n\n## Exact source excerpts\n${a.evidence.map(p => `### ${p.id}: ${p.title}\n${p.verified ? 'VERIFIED excerpt; not a verified interpretation' : 'UNVERIFIED — demonstration only'}\n${p.document} — ${p.section}\nSource: ${p.sourceUrl || 'No official source; simulated data'}\nChecked: ${p.checkedAt || 'Not verified'}\n\n> ${p.text}`).join('\n\n')}\n`;
}
export function reportMarkdown(a: Analysis): string {
  return `${policyMarkdown(a)}\n## Potential conflicts — legal review required\n${a.conflicts.map(c => `### ${c.a.title} / ${c.b.title}\nSeverity: ${c.severity}\n${c.explanation}\nAffected: ${c.affected}\nSuggested review & engineering response: ${c.resolution}`).join('\n\n') || 'No rule-based tensions detected; this is not a compliance clearance.'}\n`;
}
