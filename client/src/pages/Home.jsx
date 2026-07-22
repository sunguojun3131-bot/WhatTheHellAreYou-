import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="page">
      <p className="chip" style={{ display: 'inline-block' }}>
        娱乐向 · 无需登录 · 约 4 分钟 · 30 题
      </p>
      <h1 className="brand-cn">你是个什么东西？</h1>
      <p className="brand-en">What the Hell Are You?</p>

      <div style={{ marginTop: 36 }}>
        <Link
          to="/quiz"
          className="btn btn-primary"
          style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}
        >
          开始测试
        </Link>
      </div>

      <div className="ad-slot ad-slot--inline" aria-hidden="true">
        <span>广告位预留</span>
      </div>
    </main>
  );
}
