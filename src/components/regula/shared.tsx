import { Check, ChevronDown, Info, ShieldCheck } from 'lucide-react';
import { useWorkspace } from './workspace-context';
import { DISCLAIMER } from '@/lib/legal-engine';
export function Status({ children, tone = 'muted' }: { children: React.ReactNode; tone?: 'success'|'warning'|'info'|'muted'|'violet' }) {
  return <span className={`status status-${tone}`}>{children}</span>;
}
export function PageHeading({ title, description, children }: { title: string; description: string; children?: React.ReactNode }) {
  return <div className="section-heading"><div><h1>{title}</h1><p>{description}</p></div>{children}</div>;
}
export function SafetyFooter() { return <footer className="safety-footer"><ShieldCheck className="size-3.5 shrink-0"/><span>{DISCLAIMER}</span></footer>; }
export function DemoNotice({ children }: { children?: React.ReactNode }) { return <div className="flex items-start gap-2.5 rounded-md border border-border bg-info-soft px-4 py-3 text-xs leading-relaxed text-muted-foreground"><Info className="mt-0.5 size-4 shrink-0 text-primary"/><span>{children ?? 'Rule-based demonstration · No live AI inference or regulatory monitoring. Sample policies are not legislation. Changes last for this session.'}</span></div>; }
export function AnalysisPicker() {
  const { analyses, selectedId, selectAnalysis } = useWorkspace();
  return <div className="relative min-w-0"><select aria-label="Selected analysis" className="form-field min-w-48 appearance-none pr-9" value={selectedId} onChange={e => selectAnalysis(e.target.value)}>{analyses.map(a => <option key={a.id} value={a.id}>{a.input.product} · {a.input.jurisdictions.join(', ')}</option>)}</select><ChevronDown className="pointer-events-none absolute right-3 top-3 size-4 text-muted-foreground"/></div>;
}
export function VerifiedBadge({ verified }: { verified: boolean }) { return <Status tone={verified ? 'success' : 'warning'}>{verified ? <><Check className="size-3"/>Verified excerpt</> : 'UNVERIFIED · sample'}</Status>; }
