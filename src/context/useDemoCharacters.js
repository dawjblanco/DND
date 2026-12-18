import { useContext } from 'react'
import DemoCharacterContext from './demoCharacterContext.js'

function useDemoCharacters() {
  const context = useContext(DemoCharacterContext)

  if (!context) {
    throw new Error('useDemoCharacters debe utilizarse dentro de DemoCharacterProvider.')
  }

  return context
}

export default useDemoCharacters
