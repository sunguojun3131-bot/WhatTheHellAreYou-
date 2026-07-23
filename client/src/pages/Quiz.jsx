import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchQuestions, submitAnswers } from '../api.js';

export default function Quiz() {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [slideKey, setSlideKey] = useState(0);
  const lockRef = useRef(false);

  useEffect(() => {
    let alive = true;
    fetchQuestions()
      .then((data) => {
        if (!alive) return;
        setQuestions(data.questions);
        setAnswers(Array(data.questions.length).fill(null));
      })
      .catch((e) => setError(e.message))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  const q = questions[index];
  const isLast = questions.length > 0 && index === questions.length - 1;
  const progress = useMemo(() => {
    if (!questions.length) return 0;
    return ((index + 1) / questions.length) * 100;
  }, [index, questions.length]);

  async function finishWith(nextAnswers) {
    setSubmitting(true);
    setError('');
    try {
      const result = await submitAnswers(nextAnswers);
      sessionStorage.setItem('wthay_result', JSON.stringify(result));
      navigate(`/result/${result.personaId}`, { replace: true, state: { result } });
    } catch (e) {
      setError(e.message);
      setSubmitting(false);
      lockRef.current = false;
    }
  }

  function selectOption(optIndex) {
    if (submitting || lockRef.current) return;

    const nextAnswers = [...answers];
    nextAnswers[index] = optIndex;
    setAnswers(nextAnswers);

    // 最后一题：只选中，等用户点「查看测试结果」
    if (isLast) {
      lockRef.current = false;
      return;
    }

    lockRef.current = true;
    window.setTimeout(() => {
      setIndex((i) => i + 1);
      setSlideKey((k) => k + 1);
      lockRef.current = false;
    }, 260);
  }

  function goPrev() {
    if (index === 0 || submitting || lockRef.current) return;
    setIndex((i) => i - 1);
    setSlideKey((k) => k + 1);
  }

  function viewResult() {
    if (answers[index] == null || submitting) return;
    finishWith(answers);
  }

  if (loading) return <div className="loading">题目加载中…</div>;
  if (error && !q) return <div className="loading error">{error}</div>;
  if (!q) return null;

  return (
    <main className="page">
      <div className="quiz-top">
        <span>
          {index + 1} / {questions.length}
        </span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>

      <div className="q-panel" key={slideKey}>
        <h2 className="q-text">{q.text}</h2>

        <div className="options">
          {q.options.map((opt, i) => (
            <button
              key={i}
              type="button"
              className={`option ${answers[index] === i ? 'is-selected' : ''}`}
              onClick={() => selectOption(i)}
              disabled={submitting}
            >
              <span className="option-key">{String.fromCharCode(65 + i)}.</span>
              {opt.text}
            </button>
          ))}
        </div>
      </div>

      {error ? <p className="error">{error}</p> : null}
      {submitting ? <p className="lead">正在生成结果……</p> : null}

      <div className="quiz-footer" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {isLast ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={viewResult}
            disabled={answers[index] == null || submitting}
          >
            {submitting ? '结算中……' : '查看测试结果'}
          </button>
        ) : null}
        <button
          type="button"
          className="btn btn-ghost"
          onClick={goPrev}
          disabled={index === 0 || submitting}
          style={{ width: '100%' }}
        >
          上一题
        </button>
      </div>
    </main>
  );
}
