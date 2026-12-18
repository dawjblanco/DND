import { useCallback, useEffect, useId, useRef, useState } from 'react'

function CharacterDeleteButton({ characterName, onConfirm, className = '' }) {
  const [isConfirming, setIsConfirming] = useState(false)
  const dialogTitleId = useId()
  const dialogDescriptionId = useId()
  const triggerRef = useRef(null)
  const dialogRef = useRef(null)
  const cancelButtonRef = useRef(null)
  const confirmButtonRef = useRef(null)

  const restoreFocus = useCallback(() => {
    if (dialogRef.current?.isConnected) {
      return
    }

    const trigger = triggerRef.current
    const fallback =
      document.querySelector('#personajes .dashboard-character-actions button') ??
      document.querySelector('#personajes .dashboard-empty-state a')

    if (trigger?.isConnected) {
      trigger.focus()
    } else {
      fallback?.focus()
    }
  }, [])

  const closeDialog = useCallback(() => {
    setIsConfirming(false)
    window.setTimeout(restoreFocus, 0)
  }, [restoreFocus])

  useEffect(() => {
    if (!isConfirming) {
      return
    }

    cancelButtonRef.current?.focus()

    function handleDialogKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeDialog()
        return
      }

      if (event.key !== 'Tab') {
        return
      }

      const cancelButton = cancelButtonRef.current
      const confirmButton = confirmButtonRef.current
      const activeElement = document.activeElement

      if (event.shiftKey && activeElement === cancelButton) {
        event.preventDefault()
        confirmButton?.focus()
      } else if (!event.shiftKey && activeElement === confirmButton) {
        event.preventDefault()
        cancelButton?.focus()
      } else if (activeElement !== cancelButton && activeElement !== confirmButton) {
        event.preventDefault()
        const target = event.shiftKey ? confirmButton : cancelButton
        target?.focus()
      }
    }

    document.addEventListener('keydown', handleDialogKeyDown)
    return () => document.removeEventListener('keydown', handleDialogKeyDown)
  }, [closeDialog, isConfirming])

  return (
    <>
      <button
        className={`dashboard-button dashboard-button-danger ${className}`.trim()}
        onClick={(event) => {
          triggerRef.current =
            document.activeElement === document.body ? event.currentTarget : document.activeElement
          setIsConfirming(true)
        }}
        type="button"
      >
        Eliminar {characterName}
      </button>
      {isConfirming && (
        <div
          aria-describedby={dialogDescriptionId}
          aria-labelledby={dialogTitleId}
          aria-modal="true"
          className="demo-confirmation"
          ref={dialogRef}
          role="alertdialog"
        >
          <h2 id={dialogTitleId}>¿Eliminar a {characterName}?</h2>
          <p id={dialogDescriptionId}>
            Se quitará de esta sesión demo. No se guarda ningún cambio y se perderá al recargar la
            página.
          </p>
          <div className="demo-confirmation-actions">
            <button
              className="dashboard-button dashboard-button-secondary"
              onClick={closeDialog}
              ref={cancelButtonRef}
              type="button"
            >
              Cancelar
            </button>
            <button
              className="dashboard-button dashboard-button-danger"
              onClick={() => {
                onConfirm()
                closeDialog()
              }}
              ref={confirmButtonRef}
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
