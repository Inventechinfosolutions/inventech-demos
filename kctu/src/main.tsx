import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.tsx"
import Landing from "./landing/Landing.tsx"

const showDeck = new URLSearchParams(window.location.search).has("slide")

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {showDeck ? <App /> : <Landing />}
  </StrictMode>,
)
