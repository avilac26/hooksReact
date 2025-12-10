import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Tarjeta from './Tarjeta'

function App() {
  const [verTarjeta, setVerTarjeta] = useState(false)

  const modificarVerTarjeta = () => {
    setVerTarjeta(!verTarjeta);
  }

  return (
    <>
      <h1>Hoy vamos a ver useEffect</h1>
      <button onClick={modificarVerTarjeta} >Mostrar/Ocultar Tarjeta</button>
      {verTarjeta == true ? <Tarjeta/> : null }
    </>
  )
}

export default App;
