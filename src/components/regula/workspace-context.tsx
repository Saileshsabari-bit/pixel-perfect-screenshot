import { createContext, useContext, useRef, useState, type ReactNode } from 'react';
import { initialCorpus } from '@/lib/legal-corpus';
import { analyzeFeature, agents, simulateAmendment, type AgentId, type AgentStatus, type Analysis, type AmendmentResult, type FeatureInput, type Provision } from '@/lib/legal-engine';

const seedInputs: FeatureInput[] = [
  { product: 'PayFlow', description: 'Cross-border payment analytics with transaction retention and customer deletion requests.', industry: 'Fintech', jurisdictions: ['India', 'EU', 'USA'] },
  { product: 'CareSync', description: 'Patient profile storage and privacy request management.', industry: 'Healthcare', jurisdictions: ['EU'] },
  { product: 'ShopSphere', description: 'Customer purchase analytics and account erasure.', industry: 'E-commerce', jurisdictions: ['EU', 'USA'] },
  { product: 'TalentBridge', description: 'Recruitment profiles and secure candidate record storage.', industry: 'HR technology', jurisdictions: ['India', 'EU'] },
];
const initialAnalyses = seedInputs.map((input, i) => analyzeFeature(input, initialCorpus, `demo-${i + 1}`, `2026-12-0${4 - i}T08:00:00.000Z`, true));
const readyStatuses = (): Record<AgentId, AgentStatus> => ({ research: 'Ready', analysis: 'Ready', conflict: 'Ready', solution: 'Ready', architecture: 'Ready', update: 'Ready' });
interface WorkspaceValue {
  corpus: Provision[]; analyses: Analysis[]; current: Analysis | null; selectedId: string;
  statuses: Record<AgentId,AgentStatus>; running: boolean; amendment: AmendmentResult | null;
  selectAnalysis: (id: string) => void; runAnalysis: (input: FeatureInput) => Promise<void>;
  saveProvision: (provision: Provision) => void; runAmendment: (id: string, text: string, value: number | null) => void;
}
const Context = createContext<WorkspaceValue | null>(null);
export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [corpus, setCorpus] = useState(initialCorpus);
  const [analyses, setAnalyses] = useState(initialAnalyses);
  const [selectedId, selectAnalysis] = useState('demo-1');
  const [statuses, setStatuses] = useState(readyStatuses);
  const [running, setRunning] = useState(false);
  const busy = useRef(false);
  const [amendment, setAmendment] = useState<AmendmentResult | null>(null);
  const current = analyses.find(a => a.id === selectedId) ?? null;
  async function runAnalysis(input: FeatureInput) {
    if (busy.current) return;
    busy.current = true; setRunning(true); setStatuses(readyStatuses());
    try {
      for (const agent of agents) {
        setStatuses(s => ({ ...s, [agent.id]: 'Running' }));
        await new Promise(resolve => setTimeout(resolve, 450));
        setStatuses(s => ({ ...s, [agent.id]: 'Completed' }));
      }
      const result = analyzeFeature(input, corpus, `analysis-${Date.now()}`);
      setAnalyses(a => [result, ...a]); selectAnalysis(result.id);
    } finally { setRunning(false); busy.current = false; }
  }
  function saveProvision(provision: Provision) { setCorpus(c => c.some(p => p.id === provision.id) ? c.map(p => p.id === provision.id ? provision : p) : [...c, provision]); }
  function runAmendment(id: string, text: string, value: number | null) {
    const target = corpus.find(p => p.id === id);
    if (!target) return;
    const result = simulateAmendment(target, text, value, corpus, selectedId ? [...analyses.filter(a => a.id === selectedId), ...analyses.filter(a => a.id !== selectedId)] : analyses);
    if (!result) return;
    setAmendment(result); setCorpus(result.amendedCorpus);
    setAnalyses(previous => previous.map(a => result.affected.includes(a.id) ? analyzeFeature(a.input, result.amendedCorpus, a.id, a.createdAt, a.demo) : a));
    setStatuses(s => ({ ...s, update: 'Completed' }));
  }
  return <Context.Provider value={{ corpus, analyses, current, selectedId, statuses, running, amendment, selectAnalysis, runAnalysis, saveProvision, runAmendment }}>{children}</Context.Provider>;
}
export function useWorkspace() { const value = useContext(Context); if (!value) throw new Error('WorkspaceProvider required'); return value; }
export function downloadText(filename: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }));
  const a = document.createElement('a'); a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
