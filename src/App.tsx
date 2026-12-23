import { useState } from 'react'
import gameLogo from './assets/82-0-Logo.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import bball from './assets/bball.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  type Screen = 'home' | 'host' | 'join' | 'solo'

  const [screen, setScreen] = useState<Screen>('home')

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={gameLogo} className="base" width="139.5" height="160" alt="" />
        </div>
        <div>
          <h1>Can you go 82-0?</h1>
          <p>
            Draft a team of historic players and attempt to go undefeated in a simulated season.
          </p>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="gameSection">
        <div id="games">
            <img src={bball} className="base" width="40" height="40" alt="" />
          <h2>Current Options</h2>
          <p>More to come</p>
          <ul>
            <li>
              <button
          type="button"
          className="gameMode"
          
          onClick={() => setScreen('host')}
        >
          Host Game
        </button>
        <li>
              <button
          type="button"
          className="gameMode"
          onClick={() => setScreen('join')}
        >
          Join Game
        </button>
            </li><li>
              <button
          type="button"
          className="gameMode"
          onClick={() => setScreen('solo')}
        >
          Solo Game
        </button>
        <li>
              <button
          type="button"
          className="gameMode"
          onClick={() => setScreen('home')}
        >
          Home
        </button>
            </li>
            </li>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Check out our social media profiles</p>
          <ul>
            <li>
              <a href="https://github.com/tooshfty" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://discord.com/users/217171597105168384" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
            </li>
            <li>
              
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
