import { useCallback, useEffect, useRef } from 'react'
import './BorderGlow.css'

function parseHSL(hslString) {
  const match = hslString.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/)
  if (!match) return { h: 40, s: 80, l: 80 }
  return {
    h: parseFloat(match[1]),
    s: parseFloat(match[2]),
    l: parseFloat(match[3]),
  }
}

function buildGlowVars(glowColor, intensity) {
  const { h, s, l } = parseHSL(glowColor)
  const base = `${h}deg ${s}% ${l}%`
  const opacities = [100, 60, 50, 40, 30, 20, 10]
  const keys = ['', '-60', '-50', '-40', '-30', '-20', '-10']
  const variables = {}

  opacities.forEach((opacity, index) => {
    variables[`--glow-color${keys[index]}`] =
      `hsl(${base} / ${Math.min(opacity * intensity, 100)}%)`
  })

  return variables
}

function BorderGlow({
  children,
  className = '',
  edgeSensitivity = 30,
  glowColor = '40 80 80',
  backgroundColor = '#120f17',
  borderRadius = 28,
  glowRadius = 40,
  glowIntensity = 1,
}) {
  const cardRef = useRef(null)
  const pointerFrameRef = useRef(0)
  const pointerPositionRef = useRef({ x: 0, y: 0 })

  const updatePointer = useCallback(() => {
    pointerFrameRef.current = 0
    const card = cardRef.current
    if (!card) return

    const rect = card.getBoundingClientRect()
    const x = pointerPositionRef.current.x - rect.left
    const y = pointerPositionRef.current.y - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const deltaX = x - centerX
    const deltaY = y - centerY
    const scaleX = deltaX === 0 ? Infinity : centerX / Math.abs(deltaX)
    const scaleY = deltaY === 0 ? Infinity : centerY / Math.abs(deltaY)
    const edge = Math.min(Math.max(1 / Math.min(scaleX, scaleY), 0), 1)
    const degrees = deltaX === 0 && deltaY === 0
      ? 0
      : Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90
    const angle = degrees < 0 ? degrees + 360 : degrees

    card.classList.add('is-pointer-active')
    card.style.setProperty('--edge-proximity', (edge * 100).toFixed(3))
    card.style.setProperty('--cursor-angle', `${angle.toFixed(3)}deg`)
  }, [])

  const handlePointerMove = useCallback((event) => {
    pointerPositionRef.current.x = event.clientX
    pointerPositionRef.current.y = event.clientY
    if (pointerFrameRef.current === 0) {
      pointerFrameRef.current = requestAnimationFrame(updatePointer)
    }
  }, [updatePointer])

  const handlePointerLeave = useCallback(() => {
    const card = cardRef.current
    if (!card) return
    cancelAnimationFrame(pointerFrameRef.current)
    pointerFrameRef.current = 0
    card.classList.remove('is-pointer-active')
    card.style.setProperty('--edge-proximity', '0')
  }, [])

  useEffect(() => () => cancelAnimationFrame(pointerFrameRef.current), [])

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`border-glow-card ${className}`.trim()}
      style={{
        '--card-bg': backgroundColor,
        '--edge-sensitivity': edgeSensitivity,
        '--border-radius': `${borderRadius}px`,
        '--glow-padding': `${glowRadius}px`,
        ...buildGlowVars(glowColor, glowIntensity),
      }}
    >
      <span className="edge-light" aria-hidden="true" />
      <div className="border-glow-inner">{children}</div>
    </div>
  )
}

export default BorderGlow
