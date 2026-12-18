import { useId, useState } from 'react'

function CharacterDeleteButton({ characterName, onConfirm, className = '' }) {
  const [isConfirming, setIsConfirming] = useState(false)
  const dialogTitleId = useId()

  return (
    <>
      <button
        className={`dashboard-button dashboard-button-danger ${className}`.trim()}
        onClick={() => setIsConfirming(true)}
        type="button"
      >
        Eliminar {characterName}
      </button>
      {isConfirming && (
        <div
          aria-labelledby={dialogTitleId}
          aria-modal="true"
          className="demo-confirmation"
          role="alertdialog"
        >
          <h2 id={dialogTitleId}>¿Eliminar a {characterName}?</h2>
          <p>
            Se quitará de esta sesión demo. No se guarda ningún cambio y se perderá al recargar la
            página.
          </p>
          <div className="demo-confirmation-actions">
            <button
              className="dashboard-button dashboard-button-secondary"
              onClick={() => setIsConfirming(false)}
              type="button"
            >
              Cancelar
            </button>
            <button
              className="dashboard-button dashboard-button-danger"
              onClick={onConfirm}
              type="button"
            >
              Confirmar eliminación
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default CharacterDeleteButton
