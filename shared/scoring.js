import {
  DIMENSIONS,
  PERSONAS,
  PERSONA_BY_CODE,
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
 * 对某一形象的软匹配（仿 SBTI）
 * maxHits = 四维票数之和（现为每维 6 题 → 24）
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
    const percent = Math.round(70 + (flatPts / maxHits) * 22);
    return {
      percent: Math.min(94, percent),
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
  const percent = Math.max(
    68,
    Math.min(97, Math.round(68 + (softHits / maxHits) * 26 + exactHits * 1.8)),
  );
  return { percent, exactHits, softHits, maxHits };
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

  let personaId;
  let code = null;
  let via = 'exact';

  if (rawFlat) {
    personaId = 'human';
    via = 'balanced';
  } else {
    const energy = pickWinner(dimScores.energy, DIMENSIONS.energy.tieBreak);
    const thinking = pickWinner(dimScores.thinking, DIMENSIONS.thinking.tieBreak);
    const action = pickWinner(dimScores.action, DIMENSIONS.action.tieBreak);
    const social = pickWinner(dimScores.social, DIMENSIONS.social.tieBreak);
    code = `${energy}-${thinking}-${action}-${social}`;

    if (PERSONA_BY_CODE[code]) {
      personaId = PERSONA_BY_CODE[code];
      via = 'exact';
    } else {
      const coded = Object.values(PERSONAS).filter((p) => p.code);
      let bestDist = 99;
      let candidates = [];
      for (const p of coded) {
        const d = codeDistance(code, p.code);
        if (d < bestDist) {
          bestDist = d;
          candidates = [p];
        } else if (d === bestDist) {
          candidates.push(p);
        }
      }
      if (candidates.length === 1) {
        personaId = candidates[0].id;
        via = 'nearest';
      } else {
        candidates.sort((a, b) => compareHidden(a, b, hidden));
        personaId = candidates[0].id;
        via = 'nearest+hidden';
      }
    }
  }

  const persona = PERSONAS[personaId];
  const winners = {
    energy: pickWinner(dimScores.energy, DIMENSIONS.energy.tieBreak),
    thinking: pickWinner(dimScores.thinking, DIMENSIONS.thinking.tieBreak),
    action: pickWinner(dimScores.action, DIMENSIONS.action.tieBreak),
    social: pickWinner(dimScores.social, DIMENSIONS.social.tieBreak),
  };

  const primaryMatch = matchPersona(dimScores, winners, persona);

  // 主结果展示分：保证「你的形象」匹配度不低于同批最高候选太多
  const allMatches = Object.values(PERSONAS).map((p) => ({
    id: p.id,
    ...matchPersona(dimScores, winners, p),
  }));
  const bestOther = Math.max(
    ...allMatches.filter((m) => m.id !== personaId).map((m) => m.percent),
    0,
  );
  const displayMatchPercent = Math.max(
    primaryMatch.percent,
    Math.min(96, bestOther + 3),
  );

  const dimensions = Object.values(DIMENSIONS).map((dim) => {
    const scores = dimScores[dim.id];
    const total = Object.values(scores).reduce((a, b) => a + b, 0) || 1;
    const winner = winners[dim.id];
    const pctMap = distributePercents(scores);
    const sorted = Object.values(scores).sort((a, b) => b - a);
    const gap = (sorted[0] || 0) - (sorted[1] || 0);
    const tendency = Math.max(
      52,
      Math.min(
        96,
        Math.round(48 + scores[winner] * 10 + gap * 6 + pctMap[winner] * 0.12),
      ),
    );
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
      winner,
      winnerLabel: dim.poles[winner],
      matchPercent: tendency,
      bars,
    };
  });

  return {
    personaId,
    code: rawFlat ? null : code,
    matchedCode: persona.code,
    via,
    hidden,
    match: {
      percent: displayMatchPercent,
      exactHits: primaryMatch.exactHits,
      exactTotal: 4,
      label: `${primaryMatch.exactHits}/4 维`,
    },
    dimensions,
    persona: {
      id: persona.id,
      emoji: persona.emoji,
      name: persona.name,
      tag: persona.tag,
      quote: persona.quote,
      blurb: persona.blurb,
    },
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
