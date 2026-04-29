import { useEffect, useRef } from 'react'

export interface ShaderConfig {
  cellSize: number
  maxRadius: number
  pulseAmp: number
  pulseSpeed: number
  phaseX: number
  phaseY: number
  innerFade: number
  outerFade: number
  edgeSoft: number
  dotColor: [number, number, number]
  bgColor: [number, number, number]
  canvasSize: number
}

export const DEFAULT_SHADER_CONFIG: ShaderConfig = {
  cellSize: 4.5,
  maxRadius: 0.52,
  pulseAmp: 0.28,
  pulseSpeed: 3.2,
  phaseX: 0.07,
  phaseY: 0.05,
  innerFade: 0.1,
  outerFade: 0.5,
  edgeSoft: 0.9,
  dotColor: [0.1, 0.1, 0.1],
  bgColor: [0.98, 0.98, 0.97],
  canvasSize: 38,
}

const VS = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = (a_pos + 1.0) * 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`

const FS = `
  precision mediump float;
  uniform float u_time;
  uniform float u_cell;
  uniform float u_max_radius;
  uniform float u_pulse_amp;
  uniform float u_pulse_speed;
  uniform float u_phase_x;
  uniform float u_phase_y;
  uniform float u_inner_fade;
  uniform float u_outer_fade;
  uniform float u_edge_soft;
  uniform vec2  u_res;
  uniform vec3  u_color;
  uniform vec3  u_bg;
  varying vec2 v_uv;

  void main() {
    vec2 fragCoord = gl_FragCoord.xy;
    vec2 cell = (floor(fragCoord / u_cell) + 0.5) * u_cell;
    vec2 cellUV = vec2(cell.x / u_res.x, 1.0 - cell.y / u_res.y);

    float dist = length(cellUV - vec2(0.5));
    float lum = 1.0 - smoothstep(u_inner_fade, u_outer_fade, dist);

    float phase = cell.x * u_phase_x + cell.y * u_phase_y;
    float pulse = 1.0 + u_pulse_amp * sin(u_time * u_pulse_speed + phase);
    float d = length(fragCoord - cell);
    float radius = lum * u_cell * u_max_radius * pulse;
    float dotMask = smoothstep(radius + u_edge_soft, radius - u_edge_soft, d);

    gl_FragColor = vec4(mix(u_bg, u_color, dotMask), 1.0);
  }
`

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type)!
  gl.shaderSource(shader, src)
  gl.compileShader(shader)
  return shader
}

interface Props {
  alt: string
  className?: string
  config?: Partial<ShaderConfig>
}

export function RippleAvatar({ alt, className, config }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const configRef = useRef<ShaderConfig>(DEFAULT_SHADER_CONFIG)
  configRef.current = { ...DEFAULT_SHADER_CONFIG, ...config }

  const canvasSize = configRef.current.canvasSize

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const dpr = window.devicePixelRatio || 1
    const px = Math.round(canvasSize * dpr)
    canvas.width = px
    canvas.height = px

    const gl = canvas.getContext('webgl')
    if (!gl) return

    const vs = compileShader(gl, gl.VERTEX_SHADER, VS)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FS)
    const prog = gl.createProgram()!
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const locs = {
      uTime:       gl.getUniformLocation(prog, 'u_time'),
      uCell:       gl.getUniformLocation(prog, 'u_cell'),
      uMaxRadius:  gl.getUniformLocation(prog, 'u_max_radius'),
      uPulseAmp:   gl.getUniformLocation(prog, 'u_pulse_amp'),
      uPulseSpeed: gl.getUniformLocation(prog, 'u_pulse_speed'),
      uPhaseX:     gl.getUniformLocation(prog, 'u_phase_x'),
      uPhaseY:     gl.getUniformLocation(prog, 'u_phase_y'),
      uInnerFade:  gl.getUniformLocation(prog, 'u_inner_fade'),
      uOuterFade:  gl.getUniformLocation(prog, 'u_outer_fade'),
      uEdgeSoft:   gl.getUniformLocation(prog, 'u_edge_soft'),
      uRes:        gl.getUniformLocation(prog, 'u_res'),
      uColor:      gl.getUniformLocation(prog, 'u_color'),
      uBg:         gl.getUniformLocation(prog, 'u_bg'),
    }

    gl.uniform2f(locs.uRes, px, px)

    const startTime = performance.now()
    let raf = 0

    function frame(ts: number) {
      const t = (ts - startTime) / 1000
      const c = configRef.current
      gl!.uniform1f(locs.uTime, t)
      gl!.uniform1f(locs.uCell, c.cellSize)
      gl!.uniform1f(locs.uMaxRadius, c.maxRadius)
      gl!.uniform1f(locs.uPulseAmp, c.pulseAmp)
      gl!.uniform1f(locs.uPulseSpeed, c.pulseSpeed)
      gl!.uniform1f(locs.uPhaseX, c.phaseX)
      gl!.uniform1f(locs.uPhaseY, c.phaseY)
      gl!.uniform1f(locs.uInnerFade, c.innerFade)
      gl!.uniform1f(locs.uOuterFade, c.outerFade)
      gl!.uniform1f(locs.uEdgeSoft, c.edgeSoft)
      gl!.uniform3fv(locs.uColor, c.dotColor)
      gl!.uniform3fv(locs.uBg, c.bgColor)
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => cancelAnimationFrame(raf)
  }, [canvasSize])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-label={alt}
      role="img"
      style={{ display: 'block', width: canvasSize, height: canvasSize }}
    />
  )
}
