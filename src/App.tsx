import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Hola Mundo</h1>
      <div className="fex">
        <ul>
          <li>Nombre: Gary Guzman</li>
          <li>Hoobie: Jugar</li>
        </ul>
      </div>
    </>
  )
}

export default App
