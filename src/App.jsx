import { Outlet } from "react-router-dom";
import SideBar from "./components/UI/SideBar";

function App() {
  return (
    <div className="flex flex-col md:flex-row h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <SideBar />

      {/* Main content */}
      <main className="flex-1 overflow-y-auto pt-8">
        <Outlet />
      </main>
    </div>
  );
}

export default App;
