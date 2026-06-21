import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container hero-section">
      <div className="row align-items-center g-5">
        <div className="col-lg-7">
          <div className="hero-kicker">Visual Memory Challenge</div>

          <h1 className="hero-title mb-4">Memory Match Game</h1>

          <p className="hero-copy mb-4">
            Train your short-term visual memory by flipping cards, remembering
            their positions, and matching every pair before the timer runs out.
          </p>

          <div className="d-flex flex-wrap gap-3">
            <Link className="btn btn-primary btn-lg px-4" to="/setup">
              Start Game
            </Link>

            <Link className="btn btn-outline-primary btn-lg px-4" to="/game">
              Quick Play
            </Link>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="hero-panel p-4 p-md-5">
            <div className="preview-board">
              <div className="preview-card hidden-card">?</div>
              <div className="preview-card revealed-card">🎮</div>
              <div className="preview-card hidden-card">?</div>
              <div className="preview-card revealed-card">⭐</div>
              <div className="preview-card hidden-card">?</div>
              <div className="preview-card revealed-card">🎮</div>
            </div>

            <div className="text-center mt-4">
              <h2 className="h4 fw-bold mb-2">Find the matching pairs</h2>
              <p className="text-muted mb-0">
                Use focus, memory, and pattern recognition to complete each
                level.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 mt-5">
        <div className="col-md-4">
          <div className="feature-card">
            <div className="feature-icon">1</div>
            <h2 className="h5 fw-bold">Choose Your Challenge</h2>
            <p className="text-muted mb-0">
              Select Easy, Medium, or Hard mode to control the number of card
              pairs.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="feature-card">
            <div className="feature-icon">2</div>
            <h2 className="h5 fw-bold">Remember Positions</h2>
            <p className="text-muted mb-0">
              Flip two cards at a time and use visual recall to find matching
              pairs.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="feature-card">
            <div className="feature-icon">3</div>
            <h2 className="h5 fw-bold">Track Performance</h2>
            <p className="text-muted mb-0">
              Follow your moves, timer, and progress while completing the game.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;