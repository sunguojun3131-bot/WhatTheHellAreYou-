import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="page">
      <p className="chip" style={{ display: 'inline-block' }}>
        娱乐向 · 无需登录 · 约 3 分钟
      </p>
      <h1 className="brand-cn">你是个什么东西？</h1>
      <p className="brand-en">What the Hell Are You?</p>
      <p className="lead">
        22 道题，测出你到底是砖头、塑料袋，还是……一个人。纯娱乐，别认真；认真你就输了。
      </p>

      <div className="hero-art" aria-hidden="true">
        <span style={{ position: 'relative', zIndex: 1 }}>🧱</span>
      </div>

      <div className="meta-row">
        <span className="chip">仿 MBTI / SBTI 流程</span>
        <span className="chip">可分享给朋友</span>
        <span className="chip">手机优化</span>
      </div>

      <div style={{ marginTop: 28 }}>
        <Link to="/quiz" className="btn btn-primary" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>
          开始测试
        </Link>
      </div>

      <div className="ad-slot ad-slot--inline" aria-hidden="true">
        <span>广告位预留</span>
      </div>
    </main>
  );
}
