import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchQuestions, submitAnswers } from '../api.js';

const KIND_LABEL = {
  main: '正经题（大概）',
  hidden: '隐藏分题',
  void: '毫无意义题',
};

export default function Quiz() {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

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
  const progress = useMemo(() => {
    if (!questions.length) return 0;
    return ((index + 1) / questions.length) * 100;
  }, [index, questions.length]);

  const canNext = answers[index] != null;
  const isLast = index === questions.length - 1;

  function selectOption(optIndex) {
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = optIndex;
      return next;
    });
  }

  async function goNext() {
    if (!canNext || submitting) return;
    if (!isLast) {
      setIndex((i) => i + 1);
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const result = await submitAnswers(answers);
      sessionStorage.setItem('wthay_result', JSON.stringify(result));
      navigate(`/result/${result.personaId}`, { replace: true, state: { result } });
    } catch (e) {
      setError(e.message);
      setSubmitting(false);
    }
  }

  function goPrev() {
    if (index > 0) setIndex((i) => i - 1);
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
        <span>{KIND_LABEL[q.kind] || ''}</span>
      </div>
      <div className="progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>

      <span className="q-kind">{KIND_LABEL[q.kind]}</span>
      <h2 className="q-text">{q.text}</h2>

      <div className="options">
        {q.options.map((opt, i) => (
          <button
            key={i}
            type="button"
            className={`option ${answers[index] === i ? 'is-selected' : ''}`}
            onClick={() => selectOption(i)}
          >
            <span className="option-key">{String.fromCharCode(65 + i)}.</span>
            {opt.text}
          </button>
        ))}
      </div>

      {error ? <p className="error">{error}</p> : null}

      <div className="btn-row">
        <button type="button" className="btn btn-ghost" onClick={goPrev} disabled={index === 0 || submitting}>
          上一题
        </button>
        <button type="button" className="btn btn-primary" onClick={goNext} disabled={!canNext || submitting}>
          {submitting ? '结算中…' : isLast ? '查看结果' : '下一题'}
        </button>
      </div>
    </main>
  );
}
