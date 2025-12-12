import type { Mode } from '../types'

type Props = {
  mode: Mode
  bpm: number
  metronomeOn: boolean
  targetSpan: number
  edgeHold: number
  targetSize: number
  onBpmChange: (value: number) => void
  onToggleMetronome: () => void
  onSpanChange: (value: number) => void
  onEdgeHoldChange: (value: number) => void
  onSizeChange: (value: number) => void
}

export const MetronomePanel = ({
  mode,
  bpm,
  metronomeOn,
  targetSpan,
  edgeHold,
  targetSize,
  onBpmChange,
  onToggleMetronome,
  onSpanChange,
  onEdgeHoldChange,
  onSizeChange,
}: Props) => (
  <section className="panel">
    <div className="panel-header">
      <div>
        <p className="label">Metronome</p>
        <h2>Cadence keeper</h2>
      </div>
      <span className={`status ${metronomeOn ? 'on' : 'off'}`}>
        {metronomeOn ? 'Live' : 'Muted'}
      </span>
    </div>

    <div className="metronome">
      <div className="tempo">
        <input
          type="range"
          min={60}
          max={180}
          step={1}
          value={bpm}
          onChange={(e) => onBpmChange(Number(e.target.value))}
        />
        <div className="tempo-row">
          <div>
            <p className="label">Beats per minute</p>
            <p className="tempo-value">{bpm} bpm</p>
          </div>
          <div className="tempo-buttons">
            {[80, 100, 120, 140].map((value) => (
              <button key={value} className="pill" onClick={() => onBpmChange(value)}>
                {value}
              </button>
            ))}
          </div>
        </div>
      </div>

      {mode === 'x2' && (
        <>
          <div className="span-control">
            <div className="panel-header">
              <div>
                <p className="label">Target span</p>
                <p className="subtle">Distance the X travels left-right (in pixels).</p>
              </div>
              <span className="mode-pill x2">{targetSpan}px</span>
            </div>
            <input
              type="range"
              min={80}
              max={360}
              step={10}
              value={targetSpan}
              onChange={(e) => onSpanChange(Number(e.target.value))}
            />
            <div className="duration-tags">
              {[120, 200, 280, 340].map((value) => (
                <button
                  key={value}
                  className={`pill ${targetSpan === value ? 'active' : ''}`}
                  onClick={() => onSpanChange(value)}
                >
                  {value}px
                </button>
              ))}
            </div>
          </div>

          <div className="span-control">
            <div className="panel-header">
              <div>
                <p className="label">Edge hold</p>
                <p className="subtle">Time spent paused at each side (percent of beat).</p>
              </div>
              <span className="mode-pill x1">{edgeHold}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={60}
              step={5}
              value={edgeHold}
              onChange={(e) => onEdgeHoldChange(Number(e.target.value))}
            />
            <div className="duration-tags">
              {[0, 20, 40, 60].map((value) => (
                <button
                  key={value}
                  className={`pill ${edgeHold === value ? 'active' : ''}`}
                  onClick={() => onEdgeHoldChange(value)}
                >
                  {value}%
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      <div className="span-control">
        <div className="panel-header">
          <div>
            <p className="label">Target size</p>
            <p className="subtle">Adjust on-screen X size.</p>
          </div>
          <span className="mode-pill x2">{targetSize}px</span>
        </div>
        <input
          type="range"
          min={80}
          max={220}
          step={10}
          value={targetSize}
          onChange={(e) => onSizeChange(Number(e.target.value))}
        />
        <div className="duration-tags">
          {[100, 140, 180, 220].map((value) => (
            <button
              key={value}
              className={`pill ${targetSize === value ? 'active' : ''}`}
              onClick={() => onSizeChange(value)}
            >
              {value}px
            </button>
          ))}
        </div>
      </div>

      <div className="metronome-actions">
        <button className="primary wide" onClick={onToggleMetronome}>
          {metronomeOn ? 'Stop clicks' : 'Start clicks'}
        </button>
        <p className="subtle">
          Accent lands on beat 1; match head turns to the clicks.
        </p>
      </div>
    </div>
  </section>
)
