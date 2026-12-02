import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App.jsx";
import Projects from "./components/Pages/Projects.jsx";
// import Page404 from "./components/Pages/Page404.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route path="index.html" element={<Projects />} />
        </Route>

        {/* <Route path="*" element={<Page404 />} /> */}
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
