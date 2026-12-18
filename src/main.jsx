import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App.jsx";
import About from "./components/Pages/About.jsx";
import Projects from "./components/Pages/Projects.jsx";
import Contact from "./components/Pages/Contact.jsx";
import Zine from "./components/Pages/Projects/Zine.jsx";
import Ravinia from "./components/Pages/Projects/Ravinia.jsx";
import Home from "./components/Pages/Home.jsx";
import LigthGoesOut from "./components/Pages/Projects/LigthGoesOut.jsx";
import BigHeadTutorial from "./components/Pages/Projects/BigHead.jsx";
// import Page404 from "./components/Pages/Page404.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          {/* <Route path="index.html" element={<Projects />} /> */}
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="works" element={<Projects />} />
          <Route path="contact" element={<Contact />} />
          <Route path="projects/zine" element={<Zine />} />
          <Route path="projects/ravinia" element={<Ravinia />} />
          <Route path="projects/ligth_goes_out" element={<LigthGoesOut />} />
          <Route
            path="projects/big_head_tutorial"
            element={<BigHeadTutorial />}
          />
        </Route>

        {/* <Route path="*" element={<Page404 />} /> */}
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
