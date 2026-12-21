const KEY = 'yiqi-progress';
export type Progress = { done: number[]; scores: Record<string, number> };
export function read(): Progress {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return { done: Array.isArray(p.done) ? p.done : [], scores: p.scores ?? {} };
  } catch { return { done: [], scores: {} }; }
}
export function write(p: Progress) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* storage unavailable */ } }
export function reset() { try { localStorage.removeItem(KEY); } catch { /* storage unavailable */ } }
