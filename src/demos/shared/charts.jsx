import { useId } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '../../lib/cn.js'

/**
 * Charts for the product demos.
 *
 * Drawn as plain SVG with a fixed viewBox, so they stay crisp at any size,
 * need no charting dependency and inherit the CampusCreatives palette rather
 * than bringing a third one in with them.
 *
 * The palette below is the brand ramp plus the two semantic colours the site
 * already defines. Every series colour is checked for contrast against the
 * white card it sits on.
 */

export const CHART_COLORS = {
  navy: '#102C50',
  blue: '#245B91',
  accent: '#65A9DD',
  light: '#93C4E8',
  success: '#12704F',
  warning: '#A35C00',
  danger: '#B42318',
  slate: '#8FA3BA',
}

/** Ordered series colours, for categorical charts. */
export const SERIES_COLORS = [
  CHART_COLORS.navy,
  CHART_COLORS.blue,
  CHART_COLORS.accent,
  CHART_COLORS.success,
  CHART_COLORS.warning,
  CHART_COLORS.light,
]

/**
 * A donut chart with a centred total.
 *
 * `data` is `[{ label, value, color? }]`.
 */
export function DonutChart({
  data = [],
  size = 180,
  thickness = 22,
  centerValue,
  centerLabel,
  className,
  legend = false,
}) {
  const gradientId = useId()
  const reduceMotion = useReducedMotion()

  const total = data.reduce((sum, item) => sum + (Number(item.value) || 0), 0)
  const radius = (size - thickness) / 2
  const circumference = 2 * Math.PI * radius

  let offset = 0
  const segments = data.map((item, index) => {
    const value = Number(item.value) || 0
    const length = total > 0 ? (value / total) * circumference : 0
    const segment = {
      key: `${item.label}-${index}`,
      label: item.label,
      value,
      color: item.color || SERIES_COLORS[index % SERIES_COLORS.length],
      length,
      offset,
    }
    offset += length
    return segment
  })

  return (
    <div className={cn('flex items-center gap-5', className)}>
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label={
            centerLabel
              ? `${centerLabel}: ${data.map((d) => `${d.label} ${d.value}`).join(', ')}`
              : 'Donut chart'
          }
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={CHART_COLORS.blue} />
              <stop offset="100%" stopColor={CHART_COLORS.accent} />
            </linearGradient>
          </defs>

          {/* Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#E9EFF6"
            strokeWidth={thickness}
          />

          {segments.map((segment, index) => (
            <motion.circle
              key={segment.key}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={segment.color}
              strokeWidth={thickness}
              strokeLinecap="butt"
              strokeDasharray={`${segment.length} ${circumference - segment.length}`}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
              initial={reduceMotion ? false : { strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: -segment.offset }}
              transition={{ duration: 0.8, delay: index * 0.07, ease: 'easeOut' }}
            />
          ))}

          {/* Inner ring, drawn to keep the hole clean on white cards */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius - thickness / 2}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={1}
          />
        </svg>

        {centerValue !== undefined ? (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-2xl leading-none font-bold text-ink">
              {centerValue}
            </span>
            {centerLabel ? (
              <span className="mt-1 text-[0.6875rem] text-ink-faint">{centerLabel}</span>
            ) : null}
          </div>
        ) : null}
      </div>

      {legend ? (
        <ul className="flex min-w-0 flex-1 flex-col gap-2">
          {segments.map((segment) => (
            <li key={segment.key} className="flex items-center gap-2.5 text-sm">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-[3px]"
                style={{ backgroundColor: segment.color }}
                aria-hidden="true"
              />
              <span className="min-w-0 flex-1 truncate text-ink-soft">{segment.label}</span>
              <span className="font-display font-semibold text-ink">{segment.value}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

/**
 * Vertical bar chart.
 *
 * `data` is `[{ label, value, color? }]`.
 */
export function BarChart({
  data = [],
  height = 220,
  color = CHART_COLORS.blue,
  valueSuffix = '',
  className,
  gridValues = 4,
}) {
  const width = 640
  const padLeft = 44
  const padBottom = 34
  const padTop = 16
  const plotHeight = height - padBottom - padTop
  const plotWidth = width - padLeft - 16

  const max = Math.max(1, ...data.map((d) => Number(d.value) || 0))
  const step = max / gridValues

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn('h-auto w-full', className)}
      role="img"
      aria-label="Bar chart"
    >
      {/* Gridlines */}
      {Array.from({ length: gridValues + 1 }, (_, index) => {
        const value = step * index
        const y = padTop + plotHeight - (value / max) * plotHeight
        return (
          <g key={index}>
            <line
              x1={padLeft}
              y1={y}
              x2={width - 16}
              y2={y}
              stroke="#E9EFF6"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <text
              x={padLeft - 10}
              y={y + 4}
              textAnchor="end"
              fontSize="11"
              fill="#62748A"
              fontFamily="Inter, sans-serif"
            >
              {Math.round(value)}
            </text>
          </g>
        )
      })}

      {data.map((item, index) => {
        const value = Number(item.value) || 0
        const barWidth = plotWidth / data.length
        const barHeight = (value / max) * plotHeight
        const x = padLeft + index * barWidth + barWidth * 0.22
        const y = padTop + plotHeight - barHeight
        const widthBar = barWidth * 0.56

        return (
          <g key={item.label}>
            <motion.rect
              x={x}
              width={widthBar}
              rx="5"
              fill={item.color || color}
              initial={{ height: 0, y: padTop + plotHeight }}
              animate={{ height: Math.max(barHeight, 0), y }}
              transition={{ duration: 0.6, delay: index * 0.05, ease: 'easeOut' }}
            />
            <text
              x={x + widthBar / 2}
              y={y - 8}
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="#14243A"
              fontFamily="Inter, sans-serif"
            >
              {value}
              {valueSuffix}
            </text>
            <text
              x={x + widthBar / 2}
              y={height - 12}
              textAnchor="middle"
              fontSize="11"
              fill="#62748A"
              fontFamily="Inter, sans-serif"
            >
              {item.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

/**
 * Horizontal bars, for ranked lists such as lead sources.
 *
 * `data` is `[{ label, value, color? }]`.
 */
export function HBarChart({ data = [], color = CHART_COLORS.blue, className, formatValue }) {
  const max = Math.max(1, ...data.map((d) => Number(d.value) || 0))

  return (
    <ul className={cn('flex flex-col gap-3', className)}>
      {data.map((item, index) => {
        const value = Number(item.value) || 0
        return (
          <li key={item.label}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="min-w-0 truncate text-ink-soft">{item.label}</span>
              <span className="font-display shrink-0 font-semibold text-ink">
                {formatValue ? formatValue(value) : value}
              </span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-brand-50">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: item.color || color }}
                initial={{ width: 0 }}
                animate={{ width: `${(value / max) * 100}%` }}
                transition={{ duration: 0.7, delay: index * 0.06, ease: 'easeOut' }}
              />
            </div>
          </li>
        )
      })}
    </ul>
  )
}

/**
 * A multi-series line chart with a soft area fill under the first series.
 *
 * `series` is `[{ name, color, points: [{ label, value }] }]`. Every series
 * must share the same x labels.
 */
export function LineChart({ series = [], height = 260, className, valueSuffix = '' }) {
  const width = 720
  const padLeft = 46
  const padRight = 18
  const padTop = 18
  const padBottom = 38
  const plotWidth = width - padLeft - padRight
  const plotHeight = height - padTop - padBottom

  const labels = series[0]?.points.map((p) => p.label) ?? []
  const max = Math.max(
    1,
    ...series.flatMap((s) => s.points.map((p) => Number(p.value) || 0)),
  )
  const gridValues = 4
  const step = max / gridValues

  const xFor = (index) =>
    padLeft + (labels.length > 1 ? (index / (labels.length - 1)) * plotWidth : plotWidth / 2)
  const yFor = (value) => padTop + plotHeight - (value / max) * plotHeight

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn('h-auto w-full', className)}
      role="img"
      aria-label="Line chart"
    >
      <defs>
        {series.map((s, index) => (
          <linearGradient
            key={s.name}
            id={`cc-line-fill-${index}-${s.name.replace(/\W/g, '')}`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor={s.color} stopOpacity="0.22" />
            <stop offset="100%" stopColor={s.color} stopOpacity="0" />
          </linearGradient>
        ))}
      </defs>

      {Array.from({ length: gridValues + 1 }, (_, index) => {
        const value = step * index
        const y = yFor(value)
        return (
          <g key={index}>
            <line
              x1={padLeft}
              y1={y}
              x2={width - padRight}
              y2={y}
              stroke="#E9EFF6"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <text
              x={padLeft - 10}
              y={y + 4}
              textAnchor="end"
              fontSize="11"
              fill="#62748A"
              fontFamily="Inter, sans-serif"
            >
              {Math.round(value)}
            </text>
          </g>
        )
      })}

      {labels.map((label, index) => (
        <text
          key={`${label}-${index}`}
          x={xFor(index)}
          y={height - 14}
          textAnchor="middle"
          fontSize="11"
          fill="#62748A"
          fontFamily="Inter, sans-serif"
        >
          {label}
        </text>
      ))}

      {series.map((s, seriesIndex) => {
        const line = s.points
          .map((point, index) => `${index === 0 ? 'M' : 'L'} ${xFor(index)} ${yFor(Number(point.value) || 0)}`)
          .join(' ')
        const area = `${line} L ${xFor(s.points.length - 1)} ${padTop + plotHeight} L ${xFor(0)} ${
          padTop + plotHeight
        } Z`

        return (
          <g key={s.name}>
            {seriesIndex === 0 ? (
              <motion.path
                d={area}
                fill={`url(#cc-line-fill-${seriesIndex}-${s.name.replace(/\W/g, '')})`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.25 }}
              />
            ) : null}
            <motion.path
              d={line}
              fill="none"
              stroke={s.color}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: seriesIndex * 0.1, ease: 'easeOut' }}
            />
            {s.points.map((point, index) => (
              <circle
                key={`${s.name}-${point.label}-${index}`}
                cx={xFor(index)}
                cy={yFor(Number(point.value) || 0)}
                r="3.2"
                fill="#FFFFFF"
                stroke={s.color}
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </g>
        )
      })}
    </svg>
  )
}

/**
 * A tiny trend line for the inside of a stat card.
 */
export function Sparkline({ points = [], color = CHART_COLORS.accent, className }) {
  if (points.length < 2) return null

  const width = 120
  const height = 36
  const max = Math.max(...points)
  const min = Math.min(...points)
  const range = max - min || 1

  const line = points
    .map((value, index) => {
      const x = (index / (points.length - 1)) * width
      const y = height - ((value - min) / range) * (height - 6) - 3
      return `${index === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn('h-9 w-full', className)}
      preserveAspectRatio="none"
      role="img"
      aria-label="Trend"
    >
      <path
        d={`${line} L ${width} ${height} L 0 ${height} Z`}
        fill={color}
        opacity="0.12"
      />
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

/** A legend row for the line chart and other multi-series charts. */
export function ChartLegend({ series = [], className }) {
  return (
    <ul className={cn('flex flex-wrap items-center gap-4', className)}>
      {series.map((s) => (
        <li key={s.name} className="flex items-center gap-2 text-xs text-ink-soft">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: s.color }}
            aria-hidden="true"
          />
          {s.name}
        </li>
      ))}
    </ul>
  )
}
