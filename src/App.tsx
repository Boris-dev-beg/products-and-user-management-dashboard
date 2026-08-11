import { Outlet } from "react-router-dom";
import SideBar from "./components/Layouts/common/SideBar";
import TopBar from "./components/Layouts/common/TopBar";
import DashboardLayout from "./components/Layouts/Dashboard/DashboardLayout";
import { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/Query-client";

function App() {
  // ! States
  const [showSideBar, setShowSideBar] = useState(false);
  return (
    <QueryClientProvider client={queryClient}>
      <section className="flex max-w-screen min-h-screen h-full ">
        {showSideBar && <SideBar />}
        <main className="flex flex-col w-full h-full bg-app-bg">
          <TopBar onClick={() => setShowSideBar(!showSideBar)} />
          <DashboardLayout>
            <Outlet />
          </DashboardLayout>
        </main>
        <ToastContainer />
      </section>
    </QueryClientProvider>
  );
}

export default App;
