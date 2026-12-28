/** Quiet drawing of branches leaving and rejoining a main line. Decorative, so hidden from assistive tech. */
const branches = [
  "M150 290C230 290 220 200 300 200H520C600 200 590 290 670 290",
  "M610 290C710 290 690 70 790 70H1010C1110 70 1090 290 1190 290",
  "M790 70C860 70 850 150 920 150H1440",
  "M880 290C950 290 940 360 1010 360H1440",
];

const nodes = [
  [150, 290],
  [300, 200],
  [450, 200],
  [610, 290],
  [790, 70],
  [960, 70],
  [1010, 150],
  [1240, 150],
  [880, 290],
  [1090, 360],
  [1190, 290],
];

export default function BranchLines() {
  return (
    <svg
      className="branch-lines"
      viewBox="0 0 1440 400"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {branches.map((d) => (
        <path key={d} d={d} />
      ))}
      <path className="branch-main" d="M0 290H1440" />
      {nodes.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={7} />
      ))}
      <circle className="branch-head" cx={1330} cy={290} r={10} />
    </svg>
  );
}
