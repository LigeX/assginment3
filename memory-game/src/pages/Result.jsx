import { Link, useSearchParams } from 'react-router-dom';
import { levels } from '../data/levels';
import { themes } from '../data/themes';

function Result() {
  const [searchParams] = useSearchParams();

  const moves = searchParams.get('moves') || '0';
  const time = searchParams.get('time') || '0';
  const score = searchParams.get('score') || '0';
  const levelKey = searchParams.get('level') || 'easy';
  const themeKey = searchParams.get('theme') || 'emojis';

  const level = levels[levelKey] || levels.easy;
  const theme = themes[themeKey] || themes.emojis;

  return (
    <div className="container py-5">
      <div className="mx-auto text-center mb-5" style={{ maxWidth: '760px' }}>
        <div className="hero-kicker">Challenge Complete</div>

        <h1 className="hero-title mb-3">Great Memory Work!</h1>

        <p className="hero-copy mx-auto">
          You completed the {level.label} level using the {theme.label} theme.
          Review your performance and try again to improve your score.
        </p>
      </div>

      <div className="hero-panel p-4 p-md-5 mx-auto" style={{ maxWidth: '900px' }}>
        <div className="result-score text-center mb-4">
          <span>Final Score</span>
          <strong>{score}</strong>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-md-3 col-6">
            <div className="result-tile">
              <span>Moves</span>
              <strong>{moves}</strong>
            </div>
          </div>

          <div className="col-md-3 col-6">
            <div className="result-tile">
              <span>Time Left</span>
              <strong>{time}s</strong>
            </div>
          </div>

          <div className="col-md-3 col-6">
            <div className="result-tile">
              <span>Level</span>
              <strong>{level.label}</strong>
            </div>
          </div>

          <div className="col-md-3 col-6">
            <div className="result-tile">
              <span>Theme</span>
              <strong>{theme.label}</strong>
            </div>
          </div>
        </div>

        <div className="d-flex flex-wrap justify-content-center gap-3">
          <Link
            className="btn btn-primary btn-lg px-4"
            to={`/game?level=${levelKey}&theme=${themeKey}`}
          >
            Play Same Setup
          </Link>

          <Link className="btn btn-outline-primary btn-lg px-4" to="/setup">
            Change Setup
          </Link>

          <Link className="btn btn-outline-secondary btn-lg px-4" to="/">
            Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Result;