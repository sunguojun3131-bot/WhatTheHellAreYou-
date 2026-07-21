import {
  DIMENSIONS,
  PERSONAS,
  PERSONA_BY_CODE,
  QUESTIONS,
} from './data.js';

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
  // 抽象度 > 反套路 > 仪式感
  const ba = a.hiddenBias || {};
  const bb = b.hiddenBias || {};
  if ((bb.abs || 0) !== (ba.abs || 0)) return (bb.abs || 0) - (ba.abs || 0);
  if ((bb.unc || 0) !== (ba.unc || 0)) return (bb.unc || 0) - (ba.unc || 0);
  return (bb.rit || 0) - (ba.rit || 0);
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

  const dimensions = Object.values(DIMENSIONS).map((dim) => {
    const scores = dimScores[dim.id];
    const total = Object.values(scores).reduce((a, b) => a + b, 0) || 1;
    const winner = winners[dim.id];
    const bars = Object.entries(dim.poles).map(([key, label]) => ({
      key,
      label,
      score: scores[key],
      percent: Math.round((scores[key] / total) * 100),
      isWinner: key === winner,
    }));
    return {
      id: dim.id,
      name: dim.name,
      winner,
      winnerLabel: dim.poles[winner],
      matchPercent: Math.round((scores[winner] / total) * 100),
      bars,
    };
  });

  return {
    personaId,
    code: rawFlat ? null : code,
    matchedCode: persona.code,
    via,
    hidden,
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
