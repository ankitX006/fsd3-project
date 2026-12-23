import { Outlet } from "react-router";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <Sidebar />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <Navbar />

        <main className="flex-1 p-5 md:p-8">
          <Outlet />
        </main>

        <footer className="border-t border-slate-200 bg-white px-6 py-4 text-center text-sm text-slate-600">
          Submitted by{" "}
          <span className="font-semibold text-slate-800">Ankit</span>{" "}
          <span className="mx-2 text-slate-300">|</span>
          Roll No:{" "}
          <span className="font-mono font-semibold text-slate-800">
            2500320100204
          </span>
        </footer>
      </div>
    </div>
  );
}

export default AppLayout;
