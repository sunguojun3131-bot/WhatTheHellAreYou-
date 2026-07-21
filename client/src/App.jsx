import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Quiz from './pages/Quiz.jsx';
import Result from './pages/Result.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/result" element={<Result />} />
        <Route path="/result/:personaId" element={<Result />} />
      </Routes>
      <div className="ad-slot ad-slot--footer" aria-hidden="true">
        <span>广告位预留</span>
      </div>
    </div>
  );
}
