import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div class ="header">
        <h1>Gestion de Notas</h1>
      </div>

      <div class ="nota-item">
        <h3>Titulo</h3>
        <form>ingresa el titulo</form>
        <h3>contenido</h3>
        <form>ingresa el contenido </form>
        <button href="Editar.jsx">Editar</button>
        
      </div>

      <div class ="lateral">
        <h3>Titulo</h3>
        <form>ingresa el titulo</form>
        <h3>contenido</h3>
        <form>ingresa el contenido </form>
        <button href="Editar.jsx">Editar</button>
        
      </div>

      

      <div>
        
      </div>

    
      
      
    </>
  )
}

export default App
