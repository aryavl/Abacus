interface Props {
  bigOn: boolean;
  small: number;
  onTapBig: () => void;
  onTapSmall: (bead: number) => void;
}

const BEAM_PX = 14;
const place = (slot: number, offset: number) => ({
  transform: `translateY(calc(var(--h) * ${slot} + ${offset}px))`,
});

export default function Abacus({ bigOn, small, onTapBig, onTapSmall }: Props) {
  return (
    <div id="frame">
      <i />
      <div id="beam" />
      <button
        type="button"
        className={`bead five${bigOn ? ' on' : ''}`}
        style={place(bigOn ? 1 : 0, 0)}
        aria-label="Big bead"
        aria-pressed={bigOn}
        onClick={onTapBig}
      >
        5
      </button>
      {[1, 2, 3, 4].map((bead) => {
        const on = bead <= small;
        return (
          <button
            key={bead}
            type="button"
            className={`bead${on ? ' on' : ''}`}
            style={place(bead + (on ? 1 : 2), BEAM_PX)}
            aria-label={`Small bead ${bead}`}
            aria-pressed={on}
            onClick={() => onTapSmall(bead)}
          >
            1
          </button>
        );
      })}
    </div>
  );
}
