import { Menu, Plus, Database } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const getPageMeta = (pathname) => {
  if (pathname === "/") {
    return {
      title: "Dashboard",
      subtitle: "Overview of your collegeDB student records",
    };
  }
  if (pathname === "/students") {
    return {
      title: "Students",
      subtitle: "Search, filter, update, and manage enrolled students",
    };
  }
  if (pathname === "/students/add") {
    return {
      title: "Add Student",
      subtitle: "Create a new document in collegeDB.students",
    };
  }
  if (pathname.startsWith("/students/edit/")) {
    return {
      title: "Edit Student",
      subtitle: "Update student details in MongoDB Atlas",
    };
  }
  return {
    title: "Student Management",
    subtitle: "MongoDB Atlas powered workspace",
  };
};

const Navbar = ({ onMenuClick }) => {
  const { pathname } = useLocation();
  const { title, subtitle } = getPageMeta(pathname);

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-lg font-semibold leading-tight text-slate-900">
            {title}
          </h1>
          <p className="hidden text-xs text-slate-500 sm:block">{subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 md:flex">
          <Database className="h-3.5 w-3.5" />
          <span>collegeDB.students</span>
        </div>

        {pathname !== "/students/add" && (
          <Link
            to="/students/add"
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add Student</span>
          </Link>
        )}
      </div>
    </header>
  );
};

export default Navbar;
