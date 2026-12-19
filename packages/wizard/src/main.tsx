import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Wizard from "./Wizard.tsx";
import "./wizard.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Wizard />
  </StrictMode>,
);
