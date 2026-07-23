import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { fetchPersona, fetchPersonaStats, trackShare } from '../api.js';
import { POLE_TIPS } from '../../../shared/data.js';

function Portrait({ personaId, name }) {
  return (
    <div className="portrait-slot">
      <img
        className="portrait-img"
        src={`/personas/${personaId}.png`}
        alt={name}
        onError={(e) => {
          const el = e.currentTarget;
          if (el.dataset.tried === 'webp') {
            el.style.display = 'none';
            el.nextElementSibling?.classList.remove('hidden');
            return;
          }
          el.dataset.tried = 'webp';
          el.src = `/personas/${personaId}.webp`;
        }}
      />
      <div className="portrait-fallback hidden">
        <strong>形象画像预留位</strong>
      </div>
    </div>
  );
}

export default function Result() {
  const { personaId } = useParams();
  const location = useLocation();
  const [result, setResult] = useState(location.state?.result || null);
  const [toast, setToast] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (result) return;
    const cached = sessionStorage.getItem('wthay_result');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (!personaId || parsed.personaId === personaId) {
          setResult(parsed);
          return;
        }
      } catch {
        /* ignore */
      }
    }

    if (!personaId) {
      setError('没有结果，请重新测试。');
      return;
    }

    Promise.all([fetchPersona(personaId), fetchPersonaStats(personaId)])
      .then(([persona, stats]) => {
        setResult({
          personaId,
          persona,
          stats,
          dimensions: [],
          match: null,
          topCandidates: [],
          via: 'shared',
        });
      })
      .catch((e) => setError(e.message));
  }, [personaId, result]);

  async function share() {
    const url = `${window.location.origin}/result/${result.personaId}`;
    const title = '你是个什么东西？';
    const text = `我是「${result.persona.name}」——${result.persona.quote}你也来测测？`;

    try {
      await trackShare();
    } catch {
      /* ignore */
    }

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        setToast('已唤起分享。');
        return;
      } catch {
        /* fallthrough */
      }
    }

    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setToast('链接已复制，去微信粘贴给朋友吧。');
    } catch {
      setToast(url);
    }
    setTimeout(() => setToast(''), 2200);
  }

  if (error) {
    return (
      <main className="page">
        <p className="error">{error}</p>
        <Link
          to="/quiz"
          className="btn btn-primary"
          style={{ display: 'block', textAlign: 'center', textDecoration: 'none', marginTop: 16 }}
        >
          重新测试
        </Link>
      </main>
    );
  }

  if (!result?.persona) {
    return <div className="loading">结果生成中……</div>;
  }

  const { persona, stats, dimensions, fingerprint, match, topCandidates } = result;
  const userPercent = stats?.percent ?? 0;
  const fpCards = (
    fingerprint?.length > 0
      ? fingerprint
      : (dimensions || []).flatMap((dim) =>
          (dim.bars || []).map((bar) => ({
            id: `${dim.id}-${bar.key}`,
            group: dim.group || dim.name,
            key: bar.key,
            label: bar.label,
            codeLabel: bar.key,
            percent: bar.percent,
            level: bar.percent >= 40 ? 'H' : bar.percent >= 20 ? 'M' : 'L',
            tip: POLE_TIPS[bar.key] || '',
            isWinner: bar.isWinner,
          })),
        )
  )
    .slice()
    .sort((a, b) => (b.percent || 0) - (a.percent || 0) || String(a.id).localeCompare(String(b.id)));

  return (
    <main className="page">
      <section className="result-hero">
        <p className="result-you">
          你是一<em>个</em>：
        </p>
        <h1 className="result-name">{persona.name}</h1>
        <p className="result-quote">{persona.quote}</p>

        {match ? (
          <div className="match-badge">
            匹配度 {match.percent}% · 精准命中 {match.exactHits}/{match.exactTotal} 维
          </div>
        ) : null}

        <p className="result-percent">
          约有 <strong style={{ color: 'var(--accent)' }}>{userPercent}%</strong> 的用户是此形象
          {stats?.totalResults != null ? `（基于 ${stats.totalResults} 次结果）` : ''}
        </p>

        <Portrait personaId={result.personaId} name={persona.name} />
      </section>

      {(persona.blurb || persona.say) && (
        <section className="analysis-stack">
          {persona.blurb ? (
            <div className="blurb-card blurb-card--quote">
              <p className="blurb">{persona.blurb}</p>
            </div>
          ) : null}

          {persona.say ? (
            <div className="blurb-card say-card">
              <p className="card-eyebrow">Personality</p>
              <h3 className="card-label">人格分析</h3>
              <p className="say">{persona.say}</p>
            </div>
          ) : null}
        </section>
      )}

      <div className="ad-slot ad-slot--inline" aria-hidden="true">
        <span>广告位预留</span>
      </div>

      {fpCards.length ? (
        <section className="fingerprint">
          <p className="fingerprint-eyebrow">该形象的十二极指纹（四维×三极）</p>
          <h2 className="fingerprint-title">
            <span className="fingerprint-name">{persona.name}</span>
            <span className="fingerprint-suffix">的典型维度落点</span>
          </h2>
          <div className="fingerprint-grid">
            {fpCards.map((card) => (
              <article
                key={card.id}
                className={`fp-card ${card.isWinner ? 'is-win' : ''}`}
              >
                <div className="fp-card-top">
                  <span className="fp-group">{card.group}</span>
                  <span className={`fp-level fp-level--${card.level}`} title={`强度 ${card.level}`}>
                    {card.level}
                  </span>
                </div>
                <h3 className="fp-name">
                  <em>{card.codeLabel}</em> {card.label}
                </h3>
                <p className="fp-tip">{card.tip || '该极点暂无描述。'}</p>
                <span className="fp-pct">{card.percent}%</span>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <p className="lead" style={{ marginTop: 24 }}>
          这是分享打开的结果页。自己测一遍才能看到维度落点与相似形象。
        </p>
      )}

      {topCandidates?.length ? (
        <>
          <h2 className="section-title">你也很像</h2>
          <p className="dim-lead">按答题命中排的相近形象，主结果仍是上面那个。</p>
          <div className="similar-grid">
            {topCandidates.map((c) => (
              <div key={c.id} className="similar-card">
                <div className="similar-thumb-wrap">
                  <img
                    className="similar-thumb"
                    src={`/personas/${c.id}.png`}
                    alt=""
                    onError={(e) => {
                      const el = e.currentTarget;
                      if (el.dataset.tried === 'webp') {
                        el.remove();
                        return;
                      }
                      el.dataset.tried = 'webp';
                      el.src = `/personas/${c.id}.webp`;
                    }}
                  />
                  <span className="similar-emoji" aria-hidden="true">
                    {c.emoji || '·'}
                  </span>
                </div>
                <div className="similar-body">
                  <strong className="similar-name">{c.name}</strong>
                  {c.quote ? <span className="similar-quote">{c.quote}</span> : null}
                  <span className="similar-score">
                    {c.percent}% · {c.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : null}

      <div className="btn-row" style={{ marginTop: 24 }}>
        <button type="button" className="btn btn-ghost" onClick={share}>
          分享给朋友
        </button>
        <Link to="/quiz" className="btn btn-primary" style={{ textAlign: 'center', textDecoration: 'none' }}>
          再测一次
        </Link>
      </div>

      <p className="lead" style={{ fontSize: '0.82rem', textAlign: 'center' }}>
        微信里可点分享复制链接，发到聊天 / 朋友圈。
      </p>

      {toast ? <div className="toast">{toast}</div> : null}
    </main>
  );
}
