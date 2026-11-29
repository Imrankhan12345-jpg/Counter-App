import { useContext } from "react"
import { ThemeContext } from "./config/Theme"
import About from "./ChangeTheme.jsx"
import "./App.css"

const App = () => {
  const { theme } = useContext(ThemeContext)

  return (
    <div id="main-container" className={theme === "light" ? "light-mode" : "dark-mode"}>
      <div id="counter-card">
        <header id="card-header">
          <span id="badge">REACT CONTEXT</span>
          <h1 id="main-heading">Smart Counter</h1>
        </header>

        <About />
      </div>
    </div>
  )
}

export default App