/**
 * 模拟 N 个用户随机答题，统计各形象占比
 * 用法：node scripts/simulate-distribution.mjs [次数=1000]
 */
import { QUESTIONS } from '../shared/data.js';
import { PERSONAS } from '../shared/data.js';
import { scoreQuiz } from '../shared/scoring.js';

const N = Number(process.argv[2]) || 1000;

function randomAnswers() {
  return QUESTIONS.map((q) => Math.floor(Math.random() * q.options.length));
}

const counts = Object.fromEntries(Object.keys(PERSONAS).map((id) => [id, 0]));
const viaCounts = {};
let matchSum = 0;
let hitSum = 0;

for (let i = 0; i < N; i++) {
  const result = scoreQuiz(randomAnswers());
  counts[result.personaId] += 1;
  viaCounts[result.via] = (viaCounts[result.via] || 0) + 1;
  matchSum += result.match?.percent || 0;
  hitSum += result.match?.exactHits || 0;
}

const rows = Object.values(PERSONAS)
  .map((p) => ({
    id: p.id,
    name: p.name,
    code: p.code || '—',
    count: counts[p.id] || 0,
    percent: (((counts[p.id] || 0) / N) * 100).toFixed(1),
  }))
  .sort((a, b) => b.count - a.count);

console.log(`\n模拟用户数：${N}`);
console.log(`题目数：${QUESTIONS.length}`);
console.log(
  `平均匹配度：${(matchSum / N).toFixed(1)}%  |  平均命中：${(hitSum / N).toFixed(1)}/24`,
);
console.log('\n分配路径 via：');
for (const [k, v] of Object.entries(viaCounts).sort((a, b) => b[1] - a[1])) {
  console.log(`  ${k.padEnd(16)} ${v}  (${((v / N) * 100).toFixed(1)}%)`);
}

console.log('\n形象占比（按次数降序）：');
console.log('─'.repeat(72));
console.log(
  `${'形象'.padEnd(28)} ${'编码'.padEnd(12)} ${'次数'.padStart(6)} ${'占比'.padStart(8)}`,
);
console.log('─'.repeat(72));
for (const r of rows) {
  const bar = '█'.repeat(Math.round(Number(r.percent) / 2));
  console.log(
    `${r.name.padEnd(28)} ${String(r.code).padEnd(12)} ${String(r.count).padStart(6)} ${(r.percent + '%').padStart(8)}  ${bar}`,
  );
}
console.log('─'.repeat(72));
console.log(
  `合计 ${rows.reduce((s, r) => s + r.count, 0)} / ${N}  |  未出现形象 ${rows.filter((r) => r.count === 0).length} 个`,
);
