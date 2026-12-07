import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { validateRecords } from "./data/types";
import { history } from "./data/history";
import { council } from "./data/council";
import { events } from "./data/events";
import { archive } from "./data/archive";
import { projects } from "./data/projects";
[history, council, events, archive, projects].forEach(validateRecords);
import "./styles/global.css";
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
