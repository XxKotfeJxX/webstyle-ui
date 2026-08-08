import "@webstyle/css";
import "./styles.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./App";

const root = document.querySelector<HTMLElement>("#root");
if (!root) throw new Error("React example requires #root");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
