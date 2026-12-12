import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import "./styles/typography.css";

const platform = navigator.userAgentData?.platform ?? navigator.platform;
if (/^Win/i.test(platform)) {
  document.documentElement.dataset.platform = "windows";
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
