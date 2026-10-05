import { useEffect, useRef } from 'react'
import styled from 'styled-components'
import onekoSprites from '../../assets/oneko.gif'

// cells of the 8×4 sheet of 32px sprites, as [column, row]; two frames per walking direction
const sprites = {
  idle: [[3, 3]],
  tired: [[3, 2]],
  sleeping: [[2, 0], [2, 1]],
  scratchSelf: [[5, 0], [6, 0], [7, 0]],
  N: [[1, 2], [1, 3]],
  NE: [[0, 2], [0, 3]],
  E: [[3, 0], [3, 1]],
  SE: [[5, 1], [5, 2]],
  S: [[6, 3], [7, 2]],
  SW: [[5, 3], [6, 1]],
  W: [[4, 2], [4, 3]],
  NW: [[1, 0], [1, 1]],
}

const SIZE = 32
const STEP = 10 // px per tick
const TICK = 100 // ms

const Cat = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  width: ${SIZE}px;
  height: ${SIZE}px;
  background: url(${onekoSprites}) 0 0 / ${SIZE * 8}px ${SIZE * 4}px no-repeat;
  image-rendering: pixelated;
  pointer-events: none;

  /* the staircase only exists on wide screens */
  @media (max-width: 899px) {
    display: none;
  }
`

function direction(dx, dy) {
  const d = Math.hypot(dx, dy)
  let name = dy / d > 0.5 ? 'S' : dy / d < -0.5 ? 'N' : ''
  name += dx / d > 0.5 ? 'E' : dx / d < -0.5 ? 'W' : ''
  return name || 'idle'
}

// Oneko walks along the top edges of the staircase tiles, from Movies down to Books
// and back, taking a break at each end. `stageRef` is the positioned element around the grid.
export default function Oneko({ stageRef }) {
  const catRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    const cat = catRef.current
    if (!stage || !cat) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let path = []
    let target = 1
    let heading = 1
    let x = null
    let y = null
    let frame = 0
    let rest = 0
    let restPose = 'idle'

    // offsets ignore transforms, so the tiles' entrance animation doesn't skew the path
    function measure() {
      path = []
      stage.querySelectorAll('li').forEach((li) => {
        const top = li.offsetTop
        path.push([li.offsetLeft + SIZE * 0.75, top], [li.offsetLeft + li.offsetWidth - SIZE * 0.75, top])
      })
      if (x === null && path.length) [x, y] = path[0]
      target = Math.min(target, path.length - 1)
    }

    function draw(pose) {
      const cells = sprites[pose]
      const [col, row] = cells[frame % cells.length]
      cat.style.backgroundPosition = `${-col * SIZE}px ${-row * SIZE}px`
      // stand on the edge: feet a few px into the tile's border
      cat.style.transform = `translate(${Math.round(x - SIZE / 2)}px, ${Math.round(y - SIZE + 4)}px)`
    }

    function tick() {
      frame++
      if (!path.length) return
      if (reduced) return draw('sleeping')

      if (rest > 0) {
        rest--
        return draw(restPose)
      }

      const [tx, ty] = path[target]
      const dx = tx - x
      const dy = ty - y
      const dist = Math.hypot(dx, dy)

      if (dist <= STEP) {
        x = tx
        y = ty
        const next = target + heading
        if (next < 0 || next >= path.length) {
          // end of the stairs: a scratch or a nap, then turn around
          heading = -heading
          restPose = Math.random() < 0.5 ? 'scratchSelf' : 'sleeping'
          rest = restPose === 'sleeping' ? 40 : 20
        }
        target += heading
        return draw('idle')
      }

      x += (dx / dist) * STEP
      y += (dy / dist) * STEP
      draw(direction(dx, dy))
    }

    measure()
    tick()
    const timer = setInterval(tick, TICK)
    const observer = new ResizeObserver(measure)
    observer.observe(stage)

    return () => {
      clearInterval(timer)
      observer.disconnect()
    }
  }, [stageRef])

  return <Cat ref={catRef} aria-hidden="true" />
}
