import type { Mode } from '../types'

type Props = {
  mode: Mode
  onModeChange: (mode: Mode) => void
  bpm: number
}

export const Hero = ({ mode, onModeChange, bpm }: Props) => (
  <header className="hero">
    <div>
      <p className="eyebrow">Vestibulo-ocular reflex trainer</p>
      <h1>VOR practice without the guesswork.</h1>
      <p className="lede">
        Switch between x1 and x2 drills, keep cadence with the metronome, and let the session timer
        handle the pacing.
      </p>
      <div className="hero-actions">
        <button
          className={`pill ${mode === 'x1' ? 'active' : ''}`}
          onClick={() => onModeChange('x1')}
        >
          VOR x1
        </button>
        <button
          className={`pill ${mode === 'x2' ? 'active' : ''}`}
          onClick={() => onModeChange('x2')}
        >
          VOR x2
        </button>
        <span className="hint">
          {mode === 'x1'
            ? 'Eyes stay locked while head moves.'
            : 'Eyes and target move opposite directions.'}
        </span>
      </div>
    </div>
    <div className="hero-card">
      <p className="label">Current pace</p>
      <div className="tempo-readout">
        <span>{bpm}</span>
        <small>bpm</small>
      </div>
      <p className="subtle">Tap the slider to match your therapist’s cue.</p>
    </div>
  </header>
)
