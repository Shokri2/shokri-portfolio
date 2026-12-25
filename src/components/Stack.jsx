// Three layers drawn in isometric view. (x, y) is the centre of the top face.
const HALF_WIDTH = 150;
const HALF_HEIGHT = 75;

function Layer({ y, depth, name, tool, active, refused, children }) {
  const w = HALF_WIDTH;
  const h = HALF_HEIGHT;
  const state = refused ? "refused" : active ? "active" : "";

  return (
    <g className={`layer ${state}`} transform={`translate(170 ${y})`}>
      <path className="left" d={`M${-w} 0L0 ${h}V${h + depth}L${-w} ${depth}Z`} />
      <path className="right" d={`M${w} 0L0 ${h}V${h + depth}L${w} ${depth}Z`} />
      <path className="face" d={`M0 ${-h}L${w} 0L0 ${h}L${-w} 0Z`} />
      <g transform="matrix(1 .5 -1 .5 0 0)">{children}</g>
      <text x={w + 22} y="4" className="layer-name">{name}</text>
      <text x={w + 22} y="26" className="layer-tool">{tool}</text>
    </g>
  );
}

export default function Stack({ times, taken, request }) {
  const { step, time, refused } = request;

  return (
    <svg className={`stack-art at-${step}`} viewBox="0 0 440 500" aria-hidden="true">
      <Layer y={400} depth={26} name="Database" tool="MongoDB" active={step === "database"} refused={step === "database" && refused}>
        {times.map((slot, index) => (
          <rect
            key={slot}
            className={taken.includes(slot) ? "slot taken" : "slot"}
            data-now={slot === time && step === "database" ? "" : undefined}
            x={-60 + (index % 3) * 42}
            y={-39 + Math.floor(index / 3) * 42}
            width="36"
            height="36"
            rx="4"
          />
        ))}
      </Layer>

      <Layer y={245} depth={16} name="API" tool="Express" active={step === "api"}>
        {[96, 64, 80, 48].map((width, index) => (
          <rect key={index} className="line" x="-52" y={-38 + index * 22} width={width} height="9" rx="4.5" />
        ))}
      </Layer>

      <Layer y={90} depth={16} name="Button" tool="React" active={step === "button"}>
        <g className="press">
          <rect className="press-side" x="-46" y="-22" width="100" height="52" rx="12" />
          <rect className="press-top" x="-50" y="-26" width="100" height="52" rx="12" />
        </g>
      </Layer>

      <circle className={refused ? "pulse refused" : "pulse"} cx="170" cy="90" r="11" />
    </svg>
  );
}
