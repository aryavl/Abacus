import { useEffect, useReducer } from 'react';
import Abacus from './components/Abacus';
import Coins from './components/Coins';
import Scenery from './components/Scenery';
import { answer, beadValue, canSwap, initialState, newQuestion, reducer, type Mode } from './game';

const STARS_KEY = 'bead-play-stars';
const GAMES: { mode: Mode; label: string }[] = [
  { mode: 'free', label: 'Free play' },
  { mode: 'show', label: 'Make it' },
  { mode: 'add', label: 'Add' },
];

function loadStars(): number {
  try {
    return Number(localStorage.getItem(STARS_KEY)) || 0;
  } catch {
    return 0;
  }
}

export default function App() {
  const [game, dispatch] = useReducer(reducer, undefined, () => initialState(loadStars()));
  const { mode, bigOn, small, question, swapped, done, message, stars } = game;
  const free = mode === 'free';
  const value = beadValue(game);

  useEffect(() => {
    try {
      localStorage.setItem(STARS_KEY, String(stars));
    } catch {
      // Storage can be blocked; the game still works without saved stars.
    }
  }, [stars]);

  const ask = (next: Mode) =>
    dispatch({ type: 'ask', mode: next, question: newQuestion(next, question) });

  return (
    <>
      <Scenery />
      <header>
        <h1>Bead play</h1>
      </header>
      <nav aria-label="Games">
        {GAMES.map((g) => (
          <button key={g.mode} type="button" aria-pressed={g.mode === mode} onClick={() => ask(g.mode)}>
            {g.label}
          </button>
        ))}
      </nav>
      <main>
        <section id="panel">
          <p id="ask">
            {mode === 'free' && 'Tap a bead to move it'}
            {mode === 'show' && `Can you make ${question.a}?`}
            {mode === 'add' && `${question.a} + ${question.b} = ?`}
          </p>
          {free && value > 0 && (
            <div id="coins">
              <Coins value={value} />
            </div>
          )}
          {mode === 'add' && (
            <div id="coins">
              {swapped ? (
                <Coins value={answer(question)} />
              ) : (
                <>
                  <Coins value={question.a} />
                  <span>+</span>
                  <Coins value={question.b} />
                </>
              )}
            </div>
          )}
          {canSwap(game) && (
            <button id="swap" type="button" onClick={() => dispatch({ type: 'swap' })}>
              Swap 5 small for 1 big
            </button>
          )}
          <p id="msg" aria-live="polite">
            {free
              ? 'The big bead is 5. Each small bead is 1. Count only the coloured beads.'
              : message}
          </p>
          {!free && (
            <div id="row">
              <button id="go" type="button" onClick={() => (done ? ask(mode) : dispatch({ type: 'check' }))}>
                {done ? 'Next' : 'Check'}
              </button>
              <div id="score">Stars: {stars}</div>
            </div>
          )}
        </section>
        <section id="aba" aria-label="Abacus">
          <Abacus
            bigOn={bigOn}
            small={small}
            onTapBig={() => dispatch({ type: 'tapBig' })}
            onTapSmall={(bead) => dispatch({ type: 'tapSmall', bead })}
          />
          {(free || done) && (
            <div id="num" aria-live="polite">
              {bigOn && small > 0 ? `5 + ${small} = ${value}` : value}
            </div>
          )}
          <button id="reset" type="button" onClick={() => dispatch({ type: 'reset' })}>
            Back to 0
          </button>
        </section>
      </main>
    </>
  );
}
