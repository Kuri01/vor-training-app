import { useEffect, useRef, useState } from 'react'

type Props = {
  visible: boolean
  onClose: () => void
}

export const SupportPrompt = ({ visible, onClose }: Props) => {
  const [scriptLoaded, setScriptLoaded] = useState(false)
  const scriptHostRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!visible || scriptLoaded) return
    if (!scriptHostRef.current) return
    const script = document.createElement('script')
    script.type = 'text/javascript'
    script.src = 'https://cdnjs.buymeacoffee.com/1.0.0/button.prod.min.js'
    script.setAttribute('data-name', 'bmc-button')
    script.setAttribute('data-slug', 'kkuriata')
    script.setAttribute('data-color', '#FFDD00')
    script.setAttribute('data-emoji', '☕')
    script.setAttribute('data-font', 'Cookie')
    script.setAttribute('data-text', 'Buy me a coffee')
    script.setAttribute('data-outline-color', '#000000')
    script.setAttribute('data-font-color', '#000000')
    script.setAttribute('data-coffee-color', '#ffffff')
    script.onload = () => setScriptLoaded(true)
    scriptHostRef.current.appendChild(script)
  }, [visible, scriptLoaded])

  if (!visible) return null

  return (
    <div className="support-layer">
      <div className="support-card">
        <p className="label">Thanks for training</p>
        <h3>Buy me a coffee?</h3>
        <p className="subtle">
          If this trainer helps, a coffee keeps the project going. Scan or tap below.
        </p>
        <img
          src="/buy-me-a-coffe-qr-code.png"
          alt="Buy me a coffee QR code"
          className="support-qr"
        />
        <div className="celebration-actions">
          <a
              className="celebration-cta"
              href="https://www.buymeacoffee.com/kkuriata"
              target="_blank"
              rel="noreferrer"
          >
            ☕ Buy me a coffee
          </a>
          <button className="ghost small-ghost" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="support-script" ref={scriptHostRef} />
      </div>
    </div>
  )
}
