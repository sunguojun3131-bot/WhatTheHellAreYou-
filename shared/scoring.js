import {
  DIMENSIONS,
  PERSONAS,
  POLE_TIPS,
  QUESTIONS,
} from './data.js';

const DIM_ORDER = ['energy', 'thinking', 'action', 'social'];

function emptyScores(poles) {
  return Object.fromEntries(Object.keys(poles).map((k) => [k, 0]));
}

function pickWinner(scores, tieBreak) {
  let best = -1;
  const tied = [];
  for (const [k, v] of Object.entries(scores)) {
    if (v > best) {
      best = v;
      tied.length = 0;
      tied.push(k);
    } else if (v === best) {
      tied.push(k);
    }
  }
  if (tied.length === 1) return tied[0];
  for (const p of tieBreak) {
    if (tied.includes(p)) return p;
  }
  return tied[0];
}

function isFlat(scores) {
  const vals = Object.values(scores);
  return Math.max(...vals) - Math.min(...vals) <= 1;
}

function codeDistance(a, b) {
  const aa = a.split('-');
  const bb = b.split('-');
  let d = 0;
  for (let i = 0; i < 4; i++) if (aa[i] !== bb[i]) d++;
  return d;
}

function hiddenScore(persona, hidden) {
  const b = persona.hiddenBias || { abs: 0, rit: 0, unc: 0 };
  return (
    hidden.abs * (b.abs + 1) +
    hidden.unc * (b.unc + 1) +
    hidden.rit * (b.rit + 1)
  );
}

function compareHidden(a, b, hidden) {
  const sa = hiddenScore(a, hidden);
  const sb = hiddenScore(b, hidden);
  if (sa !== sb) return sb - sa;
  const ba = a.hiddenBias || {};
  const bb = b.hiddenBias || {};
  if ((bb.abs || 0) !== (ba.abs || 0)) return (bb.abs || 0) - (ba.abs || 0);
  if ((bb.unc || 0) !== (ba.unc || 0)) return (bb.unc || 0) - (ba.unc || 0);
  return (bb.rit || 0) - (ba.rit || 0);
}

/** 票数 → 展示用百分比，同一维加总严格为 100 */
function distributePercents(scores) {
  const keys = Object.keys(scores);
  const total = keys.reduce((s, k) => s + scores[k], 0) || 1;
  const raw = keys.map((k) => (scores[k] / total) * 100);
  const floored = raw.map((v) => Math.floor(v));
  let remain = 100 - floored.reduce((a, b) => a + b, 0);
  const order = keys
    .map((k, i) => ({ i, frac: raw[i] - floored[i] }))
    .sort((a, b) => b.frac - a.frac);
  for (let n = 0; n < remain; n++) {
    floored[order[n % order.length].i] += 1;
  }
  return Object.fromEntries(keys.map((k, i) => [k, floored[i]]));
}

/**
 * 对某一形象的软匹配
 * 匹配度 = 细维命中数 / 总细维（24），与徽章「x/24」同一口径，不再人为抬高
 */
function matchPersona(dimScores, winners, persona) {
  const dimTotals = DIM_ORDER.map((id) =>
    Object.values(dimScores[id]).reduce((a, b) => a + b, 0),
  );
  const maxHits = dimTotals.reduce((a, b) => a + b, 0) || 24;
  const perDimMax = dimTotals[0] || 6;

  if (!persona.code) {
    let flatPts = 0;
    for (const id of DIM_ORDER) {
      const vals = Object.values(dimScores[id]);
      const spread = Math.max(...vals) - Math.min(...vals);
      flatPts += Math.max(0, perDimMax - spread);
    }
    const percent = Math.round((flatPts / maxHits) * 100);
    return {
      percent,
      exactHits: 0,
      softHits: flatPts,
      maxHits,
    };
  }

  const parts = persona.code.split('-');
  let softHits = 0;
  let exactHits = 0;
  for (let i = 0; i < 4; i++) {
    const id = DIM_ORDER[i];
    const expected = parts[i];
    softHits += dimScores[id][expected] || 0;
    if (winners[id] === expected) exactHits += 1;
  }
  const percent = Math.round((softHits / maxHits) * 100);
  return { percent, exactHits, softHits, maxHits };
}

/** 展示用形象字段（巴纳姆文案直接用 say，不再硬插四维词） */
function publicPersona(p) {
  return {
    id: p.id,
    emoji: p.emoji,
    name: p.name,
    tag: p.tag,
    quote: p.quote,
    blurb: p.blurb,
    say: p.say || '',
    code: p.code,
  };
}

/**
 * @param {number[]} answers index per question, 0-based
 */
export function scoreQuiz(answers) {
  if (!Array.isArray(answers) || answers.length !== QUESTIONS.length) {
    throw new Error('答案数量不正确');
  }

  const dimScores = {
    energy: emptyScores(DIMENSIONS.energy.poles),
    thinking: emptyScores(DIMENSIONS.thinking.poles),
    action: emptyScores(DIMENSIONS.action.poles),
    social: emptyScores(DIMENSIONS.social.poles),
  };

  const hidden = { abs: 0, rit: 0, unc: 0 };

  QUESTIONS.forEach((q, qi) => {
    const optIndex = answers[qi];
    if (optIndex == null || optIndex < 0 || optIndex >= q.options.length) {
      throw new Error(`第 ${qi + 1} 题未作答`);
    }
    const opt = q.options[optIndex];
    if (q.kind === 'main') {
      dimScores[q.dimension][opt.pole] += 1;
    } else if (q.kind === 'hidden') {
      hidden.abs += opt.abs || 0;
      hidden.rit += opt.rit || 0;
      hidden.unc += opt.unc || 0;
    }
  });

  const rawFlat =
    isFlat(dimScores.energy) &&
    isFlat(dimScores.thinking) &&
    isFlat(dimScores.action) &&
    isFlat(dimScores.social);

  const winners = {
    energy: pickWinner(dimScores.energy, DIMENSIONS.energy.tieBreak),
    thinking: pickWinner(dimScores.thinking, DIMENSIONS.thinking.tieBreak),
    action: pickWinner(dimScores.action, DIMENSIONS.action.tieBreak),
    social: pickWinner(dimScores.social, DIMENSIONS.social.tieBreak),
  };
  const code = `${winners.energy}-${winners.thinking}-${winners.action}-${winners.social}`;

  let personaId;
  let via = 'exact';

  if (rawFlat) {
    personaId = 'human';
    via = 'balanced';
  } else {
    const coded = Object.values(PERSONAS).filter((p) => p.code);
    let bestSoft = -1;
    let candidates = [];
    for (const p of coded) {
      const m = matchPersona(dimScores, winners, p);
      if (m.softHits > bestSoft) {
        bestSoft = m.softHits;
        candidates = [p];
      } else if (m.softHits === bestSoft) {
        candidates.push(p);
      }
    }
    if (candidates.length > 1) {
      const exact = candidates.filter((p) => p.code === code);
      const pool = exact.length ? exact : candidates;
      if (pool.length === 1) {
        personaId = pool[0].id;
      } else {
        let bestDist = 99;
        let near = [];
        for (const p of pool) {
          const d = codeDistance(code, p.code);
          if (d < bestDist) {
            bestDist = d;
            near = [p];
          } else if (d === bestDist) {
            near.push(p);
          }
        }
        if (near.length > 1) near.sort((a, b) => compareHidden(a, b, hidden));
        personaId = near[0].id;
      }
      via =
        PERSONAS[personaId].code === code
          ? 'exact'
          : 'best-match+tie';
    } else {
      personaId = candidates[0].id;
      via = PERSONAS[personaId].code === code ? 'exact' : 'best-match';
    }
  }

  const persona = PERSONAS[personaId];
  const primaryMatch = matchPersona(dimScores, winners, persona);

  const ranked = Object.values(PERSONAS)
    .filter((p) => p.id !== personaId)
    .map((p) => {
      const m = matchPersona(dimScores, winners, p);
      return { persona: p, match: m };
    })
    .sort((a, b) => {
      if (b.match.softHits !== a.match.softHits) {
        return b.match.softHits - a.match.softHits;
      }
      if (b.match.exactHits !== a.match.exactHits) {
        return b.match.exactHits - a.match.exactHits;
      }
      if (a.persona.code && b.persona.code) {
        return codeDistance(code, a.persona.code) - codeDistance(code, b.persona.code);
      }
      return 0;
    })
    .slice(0, 3);

  const topCandidates = ranked.map(({ persona: p, match: m }) => ({
    id: p.id,
    emoji: p.emoji,
    name: p.name,
    tag: p.tag,
    quote: p.quote,
    percent: m.percent,
    label: `${m.softHits}/${m.maxHits}`,
  }));

  const dimensions = Object.values(DIMENSIONS).map((dim, index) => {
    const scores = dimScores[dim.id];
    const winner = winners[dim.id];
    const pctMap = distributePercents(scores);
    const matchPercent = pctMap[winner];
    const level = matchPercent >= 50 ? 'H' : matchPercent >= 36 ? 'M' : 'L';
    const bars = Object.entries(dim.poles).map(([key, label]) => ({
      key,
      label,
      score: scores[key],
      percent: pctMap[key],
      isWinner: key === winner,
    }));
    return {
      id: dim.id,
      name: dim.name,
      group: dim.group,
      codeLabel: `${winner}${index + 1}`,
      winner,
      winnerLabel: dim.poles[winner],
      matchPercent,
      level,
      tip: POLE_TIPS[winner] || '',
      bars,
    };
  });

  /** 12 格完整指纹：四维 × 三极，按占比从高到低 */
  const fingerprint = dimensions
    .flatMap((dim) =>
      dim.bars.map((bar) => {
        const level = bar.percent >= 40 ? 'H' : bar.percent >= 20 ? 'M' : 'L';
        return {
          id: `${dim.id}-${bar.key}`,
          group: dim.group,
          key: bar.key,
          label: bar.label,
          codeLabel: bar.key,
          percent: bar.percent,
          level,
          tip: POLE_TIPS[bar.key] || '',
          isWinner: bar.isWinner,
        };
      }),
    )
    .sort((a, b) => b.percent - a.percent || a.id.localeCompare(b.id));

  return {
    personaId,
    code: rawFlat ? null : code,
    matchedCode: persona.code,
    via,
    hidden,
    winners,
    match: {
      percent: primaryMatch.percent,
      exactHits: primaryMatch.softHits,
      exactTotal: primaryMatch.maxHits,
      dimHits: primaryMatch.exactHits,
      dimTotal: 4,
      label: `${primaryMatch.softHits}/${primaryMatch.maxHits} 维`,
    },
    dimensions,
    fingerprint,
    topCandidates,
    persona: publicPersona(persona),
  };
}

export function getPublicQuestions() {
  return QUESTIONS.map(({ id, kind, text, options, dimension }) => ({
    id,
    kind,
    text,
    dimension: dimension || null,
    options: options.map((o) => ({ text: o.text })),
  }));
}

export function getPublicPersona(personaId) {
  const p = PERSONAS[personaId];
  if (!p) return null;
  return publicPersona(p);
}
