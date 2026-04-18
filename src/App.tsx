import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { DownloadButton } from './components/atoms'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <h1>Emotion Design System — Demo</h1>
      <p>Click to download the hero image (example atom).</p>
      <DownloadButton href={heroImg} filename="hero.png">Download Hero</DownloadButton>
    </main>
  )
}

export default App
