// Pure quiz rules, shared by the app and test.mjs.
export const shuffle = (a, rnd = Math.random) => {
  const out = [...a];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

export const sectionAt = (sections, page) =>
  sections.find(s => page >= s.start && page <= s.end);

// A review is due from the day after reading: every finished section not yet recalled.
export const dueSections = (state, today) =>
  state.lastReview === today ? [] : state.finished.filter(id => !state.reviewed.includes(id));

// Up to 10 questions from those sections, plus up to 2 older ones last answered wrong.
export const buildQuiz = (sections, ids, attempts, rnd = Math.random) => {
  const all = sections.flatMap(s => s.questions.map(q => ({ ...q, section: s.id })));
  const latest = new Map(attempts.map(a => [a.q, a.ok]));
  const own = all.filter(q => ids.includes(q.section));
  const missed = all.filter(q => !ids.includes(q.section) && latest.get(q.id) === false);
  return shuffle([...shuffle(own, rnd).slice(0, 10), ...shuffle(missed, rnd).slice(0, 2)], rnd);
};

// Import merges by section id, so later chapter packs add to earlier ones.
export const mergeSections = (old, incoming) =>
  [...new Map([...old, ...incoming].map(s => [s.id, s])).values()]
    .sort((a, b) => a.start - b.start);
