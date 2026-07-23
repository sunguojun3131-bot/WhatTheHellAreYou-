import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { fetchPersona, fetchPersonaStats, trackShare } from '../api.js';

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
      setError('没有结果，请重新测试');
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
    const text = `我是「${result.persona.name}」——${result.persona.quote} 你也来测测？`;

    try {
      await trackShare();
    } catch {
      /* ignore */
    }

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        setToast('已唤起分享');
        return;
      } catch {
        /* fallthrough */
      }
    }

    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setToast('链接已复制，去微信粘贴给朋友吧');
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
    return <div className="loading">结果生成中…</div>;
  }

  const { persona, stats, dimensions, match } = result;
  const userPercent = stats?.percent ?? 0;

  return (
    <main className="page">
      <section className="result-hero">
        <p className="result-you">
          你是一<em>个</em>：
        </p>
        <h1 className="result-name">{persona.name}</h1>
        <span className="result-tag">{persona.tag}</span>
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

        <div className="portrait-slot">
          <img
            className="portrait-img"
            src={`/personas/${result.personaId}.png`}
            alt={persona.name}
            onError={(e) => {
              const el = e.currentTarget;
              if (el.dataset.tried === 'webp') {
                el.style.display = 'none';
                el.nextElementSibling?.classList.remove('hidden');
                return;
              }
              el.dataset.tried = 'webp';
              el.src = `/personas/${result.personaId}.webp`;
            }}
          />
          <div className="portrait-fallback hidden">
            <strong>形象画像预留位</strong>
            <span>将图片放到 client/public/personas/{result.personaId}.png</span>
          </div>
        </div>
      </section>

      <section className="blurb-card">
        <h3 style={{ margin: '0 0 8px', fontSize: '1rem' }}>该形象的简单解读</h3>
        <p className="blurb">{persona.blurb}</p>
      </section>

      {match ? (
        <section className="panel-card">
          <h3>
            {persona.name}
            {persona.tag ? `（${persona.tag}）` : ''}
          </h3>
          <div className="match-badge" style={{ marginTop: 0 }}>
            匹配度 {match.percent}% · 精准命中 {match.label}
          </div>
          <p className="match-desc">
            匹配度 = 精准命中 ÷ {match.exactTotal}（{match.exactHits}/{match.exactTotal} ={' '}
            {match.percent}%），与徽章数字同一口径。系统会在全部形象里选命中最高的那个给你
            {match.dimHits != null
              ? `；其中大维完全吻合 ${match.dimHits}/${match.dimTotal}`
              : ''}
            。
          </p>
        </section>
      ) : null}

      <div className="ad-slot ad-slot--inline" aria-hidden="true">
        <span>广告位预留</span>
      </div>

      {dimensions?.length ? (
        <>
          <h2 className="section-title">维度倾向分析</h2>
          {dimensions.map((dim) => (
            <section key={dim.id} className="dim-card">
              <div className="dim-head">
                <h3>
                  {dim.name} · {dim.winnerLabel}
                </h3>
                <span className="dim-match">倾向 {dim.matchPercent}%</span>
              </div>
              {dim.bars.map((bar) => (
                <div key={bar.key} className={`bar-row ${bar.isWinner ? 'is-win' : ''}`}>
                  <span>{bar.label}</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${bar.percent}%` }} />
                  </div>
                  <span>{bar.percent}%</span>
                </div>
              ))}
            </section>
          ))}
        </>
      ) : (
        <p className="lead" style={{ marginTop: 24 }}>
          这是分享打开的结果页。自己测一遍才能看到完整维度分析。
        </p>
      )}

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
