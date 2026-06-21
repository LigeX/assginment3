import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { levels } from '../data/levels';
import { themes } from '../data/themes';

function Setup() {
  const navigate = useNavigate();
  const [level, setLevel] = useState('easy');
  const [theme, setTheme] = useState('emojis');

  function handleStart() {
    navigate(`/game?level=${level}&theme=${theme}`);
  }

  return (
    <div className="container py-5">
      <div className="mx-auto text-center mb-5" style={{ maxWidth: '760px' }}>
        <div className="hero-kicker">Game Configuration</div>
        <h1 className="hero-title mb-3">Set Your Challenge</h1>
        <p className="hero-copy mx-auto">
          Choose the number of pairs and the visual theme before starting your
          memory challenge.
        </p>
      </div>

      <div className="row g-4 align-items-stretch">
        <div className="col-lg-7">
          <div className="hero-panel p-4 p-md-5 h-100">
            <div className="mb-4">
              <label className="form-label fw-bold fs-5">Difficulty</label>
              <select
                className="form-select form-select-lg"
                value={level}
                onChange={(event) => setLevel(event.target.value)}
              >
                {Object.entries(levels).map(([key, item]) => (
                  <option key={key} value={key}>
                    {item.label} - {item.pairs} pairs, {item.timeLimit}s
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="form-label fw-bold fs-5">Theme</label>
              <select
                className="form-select form-select-lg"
                value={theme}
                onChange={(event) => setTheme(event.target.value)}
              >
                {Object.entries(themes).map(([key, item]) => (
                  <option key={key} value={key}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="alert alert-info mb-4">
              Selected mode: <strong>{levels[level].label}</strong> with{' '}
              <strong>{themes[theme].label}</strong> cards.
            </div>

            <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
              {themes[theme].cards.slice(0, 8).map((card) => (
                <span className="theme-preview" key={card}>
                  {card}
                </span>
              ))}
            </div>

            <button className="btn btn-primary btn-lg w-100" onClick={handleStart}>
              Start Memory Game
            </button>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="row g-3">
            {Object.entries(levels).map(([key, item]) => (
              <div className="col-12" key={key}>
                <button
                  className={`level-card ${level === key ? 'active' : ''}`}
                  onClick={() => setLevel(key)}
                >
                  <div>
                    <h2 className="h5 fw-bold mb-1">{item.label}</h2>
                    <p className="text-muted mb-0">
                      {item.pairs} pairs | {item.timeLimit} seconds
                    </p>
                  </div>

                  <span className="level-badge">{item.pairs * 2} cards</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Setup;