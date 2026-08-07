import { Outlet } from "react-router-dom";
import SideBar from "./components/Layouts/common/SideBar";
import TopBar from "./components/Layouts/common/TopBar";
import DashboardLayout from "./components/Layouts/Dashboard/DashboardLayout";
import { useState } from "react";

function App() {
  // ! States
  const [showSideBar, setShowSideBar] = useState(false);
  return (
    <section className="flex max-w-screen min-h-screen h-full ">
      {showSideBar && <SideBar />}
      <main className="flex flex-col w-full h-full bg-app-bg">
        <TopBar onClick={() => setShowSideBar(!showSideBar)} />
        <DashboardLayout>
          <Outlet />
        </DashboardLayout>
      </main>
    </section>
  );
}

export default App;
