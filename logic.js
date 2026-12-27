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

// A review is due once per day, for the last section you finished.
export const dueSection = (state, today) =>
  state.lastReview === today ? null : (state.finished.at(-1) ?? null);

// All questions of the section, plus up to 2 older ones whose latest answer was wrong.
export const buildQuiz = (sections, sectionId, attempts) => {
  const all = sections.flatMap(s => s.questions.map(q => ({ ...q, section: s.id })));
  const latest = new Map(attempts.map(a => [a.q, a.ok]));
  const own = all.filter(q => q.section === sectionId);
  const missed = all.filter(q => q.section !== sectionId && latest.get(q.id) === false);
  return shuffle([...own, ...shuffle(missed).slice(0, 2)]);
};

// Import merges by section id, so later chapter packs add to earlier ones.
export const mergeSections = (old, incoming) =>
  [...new Map([...old, ...incoming].map(s => [s.id, s])).values()]
    .sort((a, b) => a.start - b.start);
