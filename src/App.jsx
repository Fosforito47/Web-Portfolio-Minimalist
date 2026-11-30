import Projects from "./components/Pages/Projects";
import SideBar from "./components/UI/SideBar";
import { Chip } from "./components/UI/Chip";

function App() {
  return (
    <div className="flex flex-col md:flex-row h-screen overflow-hidden">
      {/* Sidebar */}
      <SideBar />

      {/* Main content */}
      <main className="flex-1 overflow-y-auto pt-8">
        <Projects />
      </main>
    </div>
  );
}

export default App;
