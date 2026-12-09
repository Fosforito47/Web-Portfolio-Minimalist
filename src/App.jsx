import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import SideBar from "./components/UI/SideBar";

function App() {
  const mainRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="flex flex-col md:flex-row h-screen overflow-hidden bg-background">
      <SideBar />

      <main ref={mainRef} className="flex-1 overflow-y-auto pt-8">
        <Outlet />
      </main>
    </div>
  );
}

export default App;
