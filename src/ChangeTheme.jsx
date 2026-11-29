import { useContext } from "react";
import { MyContext } from "./config/store";
import { ThemeContext } from "./config/Theme";

const About = () => {
  const { count, setReset } = useContext(MyContext)
  const { toggleTheme, theme } = useContext(ThemeContext)

  return (
    <div id="counter-body">
      {/* Theme Switcher Pill */}
      <button id="theme-btn" onClick={() => toggleTheme(theme)}>
        {theme === "light" ? "☀️ Light Mode" : "🌙 Dark Mode" }
      </button>

      {/* Big Digital Display */}
      <div id="display-box">
        <span id="count-label">CURRENT VALUE</span>
        <h2 id="count-number">{count}</h2>
      </div>

      {/* Controls Row */}
      <div id="controls-row">
        <Profile2 />
        <button id="reset-btn" onClick={() => setReset()} disabled={count === 0}>
          Reset
        </button>
        <Profile />
      </div>
    </div>
  )
}

const Profile = () => {
  const { setIncrement } = useContext(MyContext)
  return (
    <button id="inc-btn" onClick={() => setIncrement()}>
      + Increase
    </button>
  )
}

const Profile2 = () => {
  const { setDecrement, count } = useContext(MyContext)
  return (
    <button
      id="dec-btn"
      onClick={() => setDecrement()}
      disabled={count === 0}
    >
      - Decrease
    </button>
  )
}

export default About