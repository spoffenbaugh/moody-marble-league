export interface Line { name: string; values: (number | null)[]; color?: string }

interface Props {
  title: string
  lines: Line[]
  labels: string[]
  min: number
  max: number
  ticks: number[]
  format: (v: number) => string
  /** Put the smallest value at the top, for ranks. */
  topIsMin?: boolean
  dots?: boolean
  small?: boolean
  markers?: { at: number; label: string }[]
}

export function LineChart({ title, lines, labels, min, max, ticks, format, topIsMin, dots, small, markers = [] }: Props) {
  const W = small ? 360 : 900, H = small ? 190 : 460
  const pad = { l: small ? 42 : 44, r: small ? 34 : 24, t: markers.length ? 30 : 12, b: 30 }
  const x = (i: number) => pad.l + (i * (W - pad.l - pad.r)) / (labels.length - 1)
  const y = (v: number) => {
    const share = (v - min) / (max - min)
    return pad.t + (topIsMin ? share : 1 - share) * (H - pad.t - pad.b)
  }
  return (
    <div className="sc-chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} style={small ? undefined : { minWidth: 560 }}>
        {ticks.map(t => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="grid" />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end">{format(t)}</text>
          </g>
        ))}
        {labels.map((l, i) => <text key={l} x={x(i)} y={H - 8} textAnchor="middle">{l}</text>)}
        {markers.map(m => (
          <g key={m.label}>
            <line x1={x(m.at)} x2={x(m.at)} y1={pad.t} y2={H - pad.b} className="marker" />
            <text x={x(m.at)} y={pad.t - 12} textAnchor={m.at === labels.length - 1 ? 'end' : 'middle'}>{m.label}</text>
          </g>
        ))}
        {lines.map(line => {
          const points = line.values.flatMap((v, i) => (v === null ? [] : [{ i, v }]))
          const showDots = line.color && (dots || points.length === 1)
          return (
            <g key={line.name}>
              <polyline points={points.map(p => `${x(p.i)},${y(p.v)}`).join(' ')} className={line.color ? 'line' : 'line faint'} stroke={line.color}>
                <title>{line.name}</title>
              </polyline>
              {showDots && points.map(p => (
                <circle key={p.i} cx={x(p.i)} cy={y(p.v)} r={4.5} fill={line.color}>
                  <title>{`${line.name}, ${labels[p.i]}: ${format(p.v)}`}</title>
                </circle>
              ))}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
