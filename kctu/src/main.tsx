import { lazy, StrictMode, Suspense } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"

// The deck and the landing page are separate downloads, so neither slows the other.
const App = lazy(() => import("./App.tsx"))
const Landing = lazy(() => import("./landing/Landing.tsx"))

const showDeck = new URLSearchParams(window.location.search).has("slide")

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Suspense fallback={null}>{showDeck ? <App /> : <Landing />}</Suspense>
  </StrictMode>,
)
