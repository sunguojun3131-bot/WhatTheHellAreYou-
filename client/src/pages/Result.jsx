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
          via: 'shared',
        });
      })
      .catch((e) => setError(e.message));
  }, [personaId, result]);

  async function share() {
    const url = `${window.location.origin}/result/${result.personaId}`;
    const title = '你是个什么东西？';
    const text = `我是「${result.persona.emoji} ${result.persona.name}」——${result.persona.quote} 你也来测测？`;

    try {
      await trackShare();
    } catch {
      /* 统计失败不挡分享 */
    }

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        setToast('已唤起分享');
        return;
      } catch {
        /* 用户取消则走复制 */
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
        <Link to="/quiz" className="btn btn-primary" style={{ display: 'block', textAlign: 'center', textDecoration: 'none', marginTop: 16 }}>
          重新测试
        </Link>
      </main>
    );
  }

  if (!result?.persona) {
    return <div className="loading">结果生成中…</div>;
  }

  const { persona, stats, dimensions } = result;
  const percent = stats?.percent ?? 0;

  return (
    <main className="page">
      <p className="result-you">
        你是一<em>个</em>：
      </p>
      <div className="result-emoji">{persona.emoji}</div>
      <h1 className="result-name">{persona.name}</h1>
      <span className="result-tag">{persona.tag}</span>
      <p className="result-quote">{persona.quote}</p>
      <p className="result-percent">
        约有 <strong style={{ color: 'var(--accent)' }}>{percent}%</strong> 的用户是此形象
        {stats?.totalResults != null ? `（基于 ${stats.totalResults} 次结果）` : ''}
      </p>

      <div className="portrait-slot">
        <strong>形象画像预留位</strong>
        <span>以后在这里放专属立绘 / 插画</span>
        <span style={{ fontSize: '2.5rem', marginTop: 8 }}>{persona.emoji}</span>
      </div>

      <p className="blurb">{persona.blurb}</p>

      <div className="ad-slot ad-slot--inline" aria-hidden="true">
        <span>广告位预留</span>
      </div>

      {dimensions?.length ? (
        <>
          <h2 className="section-title">维度匹配度</h2>
          {dimensions.map((dim) => (
            <section key={dim.id} className="dim-card">
              <div className="dim-head">
                <h3>
                  {dim.name} · {dim.winnerLabel}
                </h3>
                <span className="dim-match">{dim.matchPercent}%</span>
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
