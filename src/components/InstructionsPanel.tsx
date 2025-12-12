import type { Mode } from '../types'

type Props = {
  mode: Mode
}

export const InstructionsPanel = ({ mode }: Props) => (
  <section className="panel instructions">
    <div className="panel-header">
      <div>
        <p className="label">How to use</p>
        <h2>Prep, move, recover</h2>
      </div>
    </div>
    <div className="steps">
      <div>
        <p className="label">1. Position</p>
        <p>
          Stand or sit tall. Choose <strong>VOR {mode.toUpperCase()}</strong> and set a time that is
          challenging but safe.
        </p>
      </div>
      <div>
        <p className="label">2. Pace</p>
        <p>
          Start the metronome. Turn your head with each click while keeping the target crisp. Pause
          if symptoms spike.
        </p>
      </div>
      <div>
        <p className="label">3. Reset</p>
        <p>Let symptoms settle between rounds. Increase duration or BPM gradually over sessions.</p>
      </div>
    </div>
  </section>
)
