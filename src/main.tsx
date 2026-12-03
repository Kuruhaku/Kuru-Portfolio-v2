import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "./context/ThemeProvider";
import App from "./App";
import "./styles/index.css";
import { ParallaxProvider } from "react-scroll-parallax";
import ReactLenis from "lenis/react";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <ParallaxProvider>
        <ReactLenis root options={{ lerp: 0.07, anchors: true }}>
          <App />
        </ReactLenis>
      </ParallaxProvider>
    </ThemeProvider>
  </StrictMode>,
);
