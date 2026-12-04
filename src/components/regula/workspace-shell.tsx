import { useState } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { LayoutDashboard, ScanLine, Network, BookOpen, GitCompareArrows, Lightbulb, Workflow, RefreshCw, ChevronDown, ArrowUpRight, Download, CircleHelp, Bell, Menu, X, ShieldCheck, Hexagon, Sparkles, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useWorkspace, downloadText } from './workspace-context';
import { reportMarkdown } from '@/lib/legal-engine';
import { Status } from './shared';
const navigation = [
  { to: '/', name: 'Dashboard', icon: LayoutDashboard, short: 'Overview' },
  { to: '/analysis', name: 'Feature analysis', icon: ScanLine, short: 'Feature analysis' },
  { to: '/agents', name: 'Multi-agent workspace', icon: Network, short: 'Multi-agent workspace' },
  { to: '/evidence', name: 'Legal evidence', icon: BookOpen, short: 'Legal evidence' },
  { to: '/conflicts', name: 'Conflict matrix', icon: GitCompareArrows, short: 'Conflict matrix' },
  { to: '/solutions', name: 'Technical solutions', icon: Lightbulb, short: 'Technical solutions' },
  { to: '/architecture', name: 'Architecture & policy', icon: Workflow, short: 'Architecture & policy' },
  { to: '/amendments', name: 'Regulatory updates', icon: RefreshCw, short: 'Regulatory updates' },
] as const;
export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const { current, analyses, running } = useWorkspace();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const currentNav = navigation.find(n => n.to === pathname);
  return <div className="workspace">
    {mobileOpen && <div className="fixed inset-0 z-20 bg-overlay md:hidden" onClick={() => setMobileOpen(false)}/>}
    <aside className="side-nav" data-open={mobileOpen}>
      <Link to="/" className="flex items-center gap-2.5 px-6 py-7" onClick={() => setMobileOpen(false)}><span className="relative text-primary"><Hexagon className="size-8" strokeWidth={1.7}/><ShieldCheck className="absolute inset-2 size-4 text-navy-foreground"/></span><span className="text-xl font-semibold">RegulaMind<span className="ml-1 text-xs font-medium text-navy-muted">AI</span></span></Link>
      <div className="mx-5 mb-6 flex items-center gap-3 rounded-md border border-navy-active bg-navy-active/40 px-3 py-3"><div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/20 text-primary"><Workflow className="size-4"/></div><div><p className="text-xs font-medium">Engineering workspace</p><p className="mt-1 text-[10px] text-navy-muted">Demonstration environment</p></div></div>
      <p className="mb-2 px-7 text-[9px] font-semibold tracking-widest text-navy-muted">WORKSPACE</p>
      <nav aria-label="Main navigation">{navigation.map(n => <Link key={n.to} to={n.to} className="nav-link" data-active={pathname === n.to} onClick={() => setMobileOpen(false)}><n.icon/><span>{n.name}</span>{n.to === '/amendments' && <span className="ml-auto rounded bg-primary/20 px-1.5 py-0.5 text-[10px] text-navy-foreground">2</span>}</Link>)}</nav>
      <div className="mt-auto px-5 pt-8"><div className="border-t border-navy-active py-5"><div className="flex items-center gap-2 text-xs"><span className="size-1.5 rounded-full bg-success"/>{running ? 'Simulation in progress' : 'All agents ready'}</div><p className="mt-2 text-[10px] text-navy-muted">6 specialized agents · Demo mode</p></div><Button variant="sidebar" className="mb-4 w-full justify-start px-1" onClick={() => setHelpOpen(true)}><CircleHelp/>Legal & workspace notes<ArrowUpRight className="ml-auto"/></Button></div>
      <div className="flex items-center gap-3 border-t border-navy-active px-5 py-5"><div className="flex size-9 items-center justify-center rounded-full bg-navy-active text-xs">RM</div><div><p className="text-xs font-medium">Demo workspace</p><p className="mt-1 text-[10px] text-navy-muted">Session-only data</p></div><ShieldCheck className="ml-auto size-4 text-navy-muted"/></div>
    </aside>
    <div className="main-workspace"><header className="workspace-header"><div className="flex min-w-0 items-center gap-3"><Button variant="ghost" size="icon" className="md:hidden" aria-label="Open navigation" onClick={() => setMobileOpen(v => !v)}>{mobileOpen ? <X/> : <Menu/>}</Button><div className="flex items-center gap-2 text-xs"><span className="hidden text-muted-foreground sm:inline">Workspace</span><ChevronRight className="hidden size-3.5 text-muted-foreground sm:block"/><span className="font-medium">{currentNav?.short ?? 'Workspace'}</span></div></div><div className="flex items-center gap-4"><span className="hidden sm:inline"><Status tone="info"><Sparkles className="size-3"/>Demo mode</Status></span><Button variant="ghost" size="icon" asChild title="Regulatory update scenarios"><Link to="/amendments" aria-label="Regulatory update scenarios"><Bell/></Link></Button><div className="hidden h-5 border-l border-border sm:block"/><Button variant="outline" className="hidden sm:inline-flex" disabled={!current || running} onClick={() => { if (current) downloadText(`${current.input.product.replace(/[^a-zA-Z0-9_-]/g,'-')}-report.md`, reportMarkdown(current)); }}><Download/>Export report</Button><div className="flex size-8 items-center justify-center rounded-full border border-border bg-info-soft text-[10px] font-semibold text-primary" title={`${analyses.length} analyses in this session`}>RM</div></div></header>{children}</div>
    <Dialog open={helpOpen} onOpenChange={setHelpOpen}><DialogContent><DialogTitle>About this workspace</DialogTitle><DialogDescription>RegulaMind AI · self-contained demonstration</DialogDescription><div className="space-y-4 text-sm leading-relaxed text-muted-foreground"><p>Analysis is a transparent, deterministic simulation, not live AI or formal legal advice. Five GDPR excerpts were checked against EUR-Lex on December 4, 2026. India and USA policies are fictional samples.</p><p>Verification applies only to the quoted text, not legal applicability or interpretation. A legal professional must review every draft and unresolved conflict.</p><p>Analyses and edits remain available while navigating this session. Reloading resets the demonstration. Download a report or policy to keep a copy.</p></div></DialogContent></Dialog>
  </div>;
}
