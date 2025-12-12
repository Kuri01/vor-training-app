import type { CSSProperties } from 'react'
import type { ConfettiPiece } from '../types'

type PieceStyle = CSSProperties & { '--drift'?: string; '--rs'?: string; '--re'?: string }

const getPieceStyle = (piece: ConfettiPiece): PieceStyle => ({
  left: piece.left,
  background: piece.color,
  width: `${piece.size}px`,
  height: `${piece.isSpark ? piece.size : piece.size * 0.45}px`,
  animationDuration: `${piece.duration}ms`,
  animationDelay: `${piece.delay}ms`,
  '--drift': piece.drift,
  '--rs': piece.rotateStart,
  '--re': piece.rotateEnd,
})

type Props = {
  visible: boolean
  confetti: ConfettiPiece[]
}

export const CelebrationOverlay = ({ visible, confetti }: Props) => {
  if (!visible) return null

  return (
    <div className="confetti-layer">
      <div className="celebration-card">
        <p className="label">Nice work</p>
        <p className="celebration-text">Session complete</p>
        <p className="subtle">Rest, reset, and build up gradually.</p>
      </div>
      <div className="confetti-wrapper">
        {confetti.map((piece) => (
          <span
            key={piece.id}
            className={`confetti-piece ${piece.isSpark ? 'spark' : ''}`}
            style={getPieceStyle(piece)}
          />
        ))}
      </div>
    </div>
  )
}
