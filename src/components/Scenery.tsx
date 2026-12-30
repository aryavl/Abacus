/** Sun, hills and palm tree behind the game. */
export default function Scenery() {
  return (
    <>
      <div id="sun" />
      <svg id="land" viewBox="0 0 1000 210" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d="M0 120Q220 30 470 110T1000 80V210H0Z" fill="var(--hill)"/>
      <path d="M0 170Q300 100 600 160T1000 140V210H0Z" fill="var(--hill2)"/>
      <path d="M648 175Q655 110 684 66L693 69Q670 115 666 175Z" fill="#8a5a34"/>
      <g fill="var(--hill2)"><path d="M688 66Q640 28 606 74Q650 54 688 66Z"/><path d="M688 66Q660 10 616 22Q664 32 688 66Z"/><path d="M688 66Q700 6 744 14Q704 30 688 66Z"/><path d="M688 66Q738 30 770 78Q728 56 688 66Z"/><path d="M688 66Q718 74 726 112Q704 84 688 66Z"/></g>
      </svg>
    </>
  );
}
