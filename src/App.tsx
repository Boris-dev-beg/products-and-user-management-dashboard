import { Outlet } from "react-router-dom";
import SideBar from "./components/Layouts/common/SideBar";
import TopBar from "./components/Layouts/common/TopBar";
import DashboardLayout from "./components/Layouts/Dashboard/DashboardLayout";

function App() {
  return (
    <section className="flex max-w-screen max-h-screen h-screen w-screen">
      <SideBar />
      <main className="flex flex-col w-full h-full bg-app-bg">
        <TopBar />
        <DashboardLayout>
          <Outlet />
        </DashboardLayout>
      </main>
    </section>
  );
}

export default App;
