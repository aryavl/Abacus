export type Mode = 'free' | 'show' | 'add';

/** "Make it" uses only `a`; "Add" asks for `a + b`. */
export interface Question {
  a: number;
  b: number;
}

export interface GameState {
  mode: Mode;
  /** Is the big bead (5) touching the beam? */
  bigOn: boolean;
  /** How many small beads (0 to 4) are touching the beam. */
  small: number;
  question: Question;
  swapped: boolean;
  done: boolean;
  message: string;
  stars: number;
}

export type Action =
  | { type: 'tapBig' }
  | { type: 'tapSmall'; bead: number }
  | { type: 'reset' }
  | { type: 'swap' }
  | { type: 'check' }
  | { type: 'ask'; mode: Mode; question: Question };

export const beadValue = (s: GameState) => (s.bigOn ? 5 : 0) + s.small;
export const answer = (q: Question) => q.a + q.b;

/** Five or more small coins on the table can be traded for a big one. */
export const canSwap = ({ mode, swapped, question: q }: GameState) =>
  mode === 'add' && !swapped && q.a < 5 && q.b < 5 && answer(q) >= 5;

const randomUpTo = (n: number) => 1 + Math.floor(Math.random() * n);

/** Picks a question different from the last one, with an answer from 1 to 9. */
export function newQuestion(mode: Mode, last: Question): Question {
  let q: Question;
  do {
    if (mode === 'add') {
      const total = 1 + randomUpTo(8);
      const a = randomUpTo(total - 1);
      q = { a, b: total - a };
    } else {
      q = { a: randomUpTo(9), b: 0 };
    }
  } while (q.a === last.a && q.b === last.b);
  return q;
}

export function initialState(stars: number): GameState {
  return {
    mode: 'free',
    bigOn: false,
    small: 0,
    question: { a: 0, b: 0 },
    swapped: false,
    done: false,
    message: '',
    stars,
  };
}

export function reducer(s: GameState, action: Action): GameState {
  const message = s.done ? s.message : '';
  switch (action.type) {
    case 'tapBig':
      return { ...s, bigOn: !s.bigOn, message };
    case 'tapSmall':
      // Beads push each other: tapping one moves every bead between it and the beam.
      return { ...s, small: action.bead <= s.small ? action.bead - 1 : action.bead, message };
    case 'reset':
      return { ...s, bigOn: false, small: 0, message };
    case 'swap':
      return { ...s, swapped: true };
    case 'check':
      if (s.done) return s;
      return beadValue(s) === answer(s.question)
        ? { ...s, done: true, stars: s.stars + 1, message: 'Yes! You got a star.' }
        : { ...s, message: `Your beads show ${beadValue(s)}. Let’s count again.` };
    case 'ask':
      return {
        ...initialState(s.stars),
        mode: action.mode,
        question: action.question,
        message: 'Show the answer with the beads.',
      };
  }
}
