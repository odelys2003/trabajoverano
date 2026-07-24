import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Dashboard } from './views/Dashboard'
import { MiPrimerComponente } from './components/MiPrimerComponente'
//import { MiPrimerComponente} from "./components/MiPrimerComponente"

function App() {
 
  return (
    <>
     <Dashboard/>
     <MiPrimerComponente/>
    </>
  )
}

export default App
