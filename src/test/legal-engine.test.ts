import { describe, expect, it } from 'vitest';
import { initialCorpus } from '@/lib/legal-corpus';
import { analyzeFeature, editProvision, simulateAmendment, type FeatureInput } from '@/lib/legal-engine';
const input: FeatureInput = { product:'Payments', description:'Personal data retention and erasure', industry:'Fintech', jurisdictions:['India','EU','USA'] };
const analyze = () => analyzeFeature(input,initialCorpus,'test','2026-12-04T01:00:00.000Z');
describe('Legal safeguards', () => {
  it('never grants verified status to user-edited statutory text', () => {
    const source = initialCorpus.find(p => p.id === 'gdpr-erasure');
    if (!source) throw new Error('Missing erasure source');
    const edited = editProvision(source,{title:source.title,text:'Fictional replacement',kind:source.kind,value:source.value});
    expect(edited.verified).toBe(false); expect(edited.sample).toBe(true); expect(edited.sourceUrl).toBe(''); expect(edited.checkedAt).toBe('');
  });
  it('does not treat fictional India or USA policies as verified legislation', () => {
    const a = analyze();
    expect(a.evidence.filter(p => ['India','USA'].includes(p.jurisdiction) && p.verified)).toHaveLength(0);
    expect(a.gaps).toHaveLength(2);
    expect(a.conflicts.length).toBeGreaterThan(0);
    expect(a.conflicts.every(c => c.status === 'Needs legal review')).toBe(true);
  });
  it('retains erasure rights and official source text when a fictional amendment changes retention', () => {
    const a = analyze(); const source = initialCorpus.find(p => p.id === 'sample-india-retention');
    if (!source) throw new Error('Missing sample source');
    const result = simulateAmendment(source,'Simulated retention change',10000,initialCorpus,[a]);
    const erasure = initialCorpus.find(p => p.id === 'gdpr-erasure');
    expect(result?.after.evidence.find(p => p.id === 'gdpr-erasure')).toEqual(erasure);
    expect(result?.after.evidence.find(p => p.id === 'gdpr-erasure')?.verified).toBe(true);
    expect(result?.after.conflicts.every(c => c.status === 'Needs legal review')).toBe(true);
  });
  it('preserves the mandatory 72-hour baseline when a fictional amendment proposes 96 hours', () => {
    const source = initialCorpus.find(p => p.id === 'gdpr-breach'); if (!source) throw new Error('Missing breach source');
    const result = simulateAmendment(source,'Fictional 96-hour window',96,initialCorpus,[analyze()]);
    expect(result?.before.deadlineHours).toBe(72); expect(result?.after.deadlineHours).toBe(72);
    expect(result?.amendedCorpus.find(p => p.id === source.id)).toEqual(source);
    expect(result?.amendedCorpus.find(p => p.id === `${source.id}-simulation`)?.verified).toBe(false);
  });
  it('applies a tighter simulated 24-hour target while retaining the official 72-hour provision', () => {
    const source = initialCorpus.find(p => p.id === 'gdpr-breach'); if (!source) throw new Error('Missing breach source');
    const result = simulateAmendment(source,'Fictional 24-hour target',24,initialCorpus,[analyze()]);
    expect(result?.after.deadlineHours).toBe(24);
    expect(result?.after.evidence.find(p => p.id === source.id)?.value).toBe(72);
  });
  it('returns only applicable jurisdiction sources and snapshots exact evidence text', () => {
    const a = analyzeFeature({...input,jurisdictions:['EU']},initialCorpus);
    expect(a.evidence).toHaveLength(5);
    expect(a.evidence.every(p => p.jurisdiction === 'EU')).toBe(true);
    expect(a.evidence[0]).toEqual(initialCorpus[0]); expect(a.evidence[0]).not.toBe(initialCorpus[0]);
  });
  it('only re-evaluates analyses whose jurisdiction includes the amended source', () => {
    const source = initialCorpus.find(p => p.id === 'sample-india-retention'); if (!source) throw new Error('Missing source');
    const eu = analyzeFeature({...input,jurisdictions:['EU']},initialCorpus,'eu');
    const india = analyzeFeature({...input,jurisdictions:['India']},initialCorpus,'india');
    const result = simulateAmendment(source,'Fictional policy',180,initialCorpus,[eu,india]);
    expect(result?.affected).toEqual(['india']); expect(result?.before.id).toBe('india');
    expect(result?.after.evidence.find(p => p.id === source.id)?.value).toBe(180);
    expect(result?.before.evidence.find(p => p.id === source.id)?.value).toBe(365);
  });
});
