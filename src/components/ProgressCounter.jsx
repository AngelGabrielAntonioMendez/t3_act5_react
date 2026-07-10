import { useState } from 'react'

function ProgressCounter({ completed, total }) {
  const [showMessage, setShowMessage] = useState(true)
  const percentage = Math.round((completed / total) * 100)

  return (
    <article className="progress-panel">
      <p className="label">Componente con estado</p>
      <h2>
        {completed} de {total} tareas completas
      </h2>
      <div className="progress-bar" aria-label={`Avance ${percentage}%`}>
        <span style={{ width: `${percentage}%` }} />
      </div>

      <button type="button" onClick={() => setShowMessage(!showMessage)}>
        {showMessage ? 'Ocultar mensaje' : 'Mostrar mensaje'}
      </button>

      {showMessage && (
        <p className="hint">
          Este texto cambia con useState cuando presionas el boton.
        </p>
      )}
    </article>
  )
}

export default ProgressCounter
