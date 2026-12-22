import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Layers,
  Loader2,
  RefreshCw,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import StudentTable from "../components/StudentTable.jsx";
import { getStudentStats } from "../services/student.service.js";

const StatCard = ({ label, value, helper, icon: Icon, iconTone }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          {label}
        </p>
        <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
          {value}
        </p>
        <p className="mt-1 text-xs text-slate-500">{helper}</p>
      </div>
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconTone}`}
      >
        <Icon className="h-5 w-5" />
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStats = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getStudentStats();
      setStats(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getStudentStats()
      .then((response) => {
        if (active) setStats(response.data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[320px] items-center justify-center rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center gap-2.5 text-sm text-slate-500">
          <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
          <span>Loading dashboard metrics...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <div className="flex-1">
            <h2 className="text-sm font-semibold text-red-900">
              Unable to connect to Student API
            </h2>
            <p className="mt-1 text-sm text-red-700">{error}</p>
            <p className="mt-2 text-xs text-red-600">
              Make sure <code className="font-mono">backend/.env</code> has your
              MongoDB Atlas <code className="font-mono">MONGO_URI</code> and the
              backend server is running on port 5000.
            </p>
            <button
              type="button"
              onClick={loadStats}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-red-700"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const totalStudents = stats?.totalStudents ?? 0;
  const branchDistribution = stats?.branchDistribution ?? [];
  const semesterDistribution = stats?.semesterDistribution ?? [];
  const recentStudents = stats?.recentStudents ?? [];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Total Students"
          value={totalStudents}
          helper="Documents in collegeDB.students"
          icon={Users}
          iconTone="bg-indigo-50 text-indigo-600"
        />
        <StatCard
          label="Active Branches"
          value={stats?.totalBranches ?? 0}
          helper="Distinct engineering departments"
          icon={Layers}
          iconTone="bg-sky-50 text-sky-600"
        />
        <StatCard
          label="Average Semester"
          value={stats?.averageSemester ?? 0}
          helper="Across all enrolled students"
          icon={BookOpen}
          iconTone="bg-emerald-50 text-emerald-600"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Students by Branch
              </h2>
              <p className="text-xs text-slate-500">
                Distribution across departments
              </p>
            </div>
          </div>

          {branchDistribution.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-400">
              No branch data yet.
            </p>
          ) : (
            <div className="space-y-3.5">
              {branchDistribution.map(({ branch, count }) => {
                const percent =
                  totalStudents > 0
                    ? Math.round((count / totalStudents) * 100)
                    : 0;
                return (
                  <div key={branch}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700">
                        {branch}
                      </span>
                      <span className="text-slate-500">
                        {count} {count === 1 ? "student" : "students"} ({percent}
                        %)
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-indigo-600 transition-all"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-slate-900">
              Students by Semester
            </h2>
            <p className="text-xs text-slate-500">
              Current semester breakdown
            </p>
          </div>

          {semesterDistribution.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-400">
              No semester data yet.
            </p>
          ) : (
            <div className="space-y-3.5">
              {semesterDistribution.map(({ semester, count }) => {
                const percent =
                  totalStudents > 0
                    ? Math.round((count / totalStudents) * 100)
                    : 0;
                return (
                  <div key={semester}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700">
                        Semester {semester}
                      </span>
                      <span className="text-slate-500">
                        {count} {count === 1 ? "student" : "students"} ({percent}
                        %)
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Recent Students
            </h2>
            <p className="text-xs text-slate-500">
              Latest entries added to collegeDB.students
            </p>
          </div>
          <Link
            to="/students"
            className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 transition hover:text-indigo-700"
          >
            <span>View all</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <StudentTable students={recentStudents} />
      </section>
    </div>
  );
};

export default Dashboard;
