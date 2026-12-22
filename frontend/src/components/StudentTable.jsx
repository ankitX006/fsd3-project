import { useState } from "react";
import { Pencil, Trash2, Loader2, Users } from "lucide-react";
import { Link } from "react-router-dom";

const branchBadgeColors = {
  CSE: "bg-indigo-50 text-indigo-700 border-indigo-200",
  IT: "bg-sky-50 text-sky-700 border-sky-200",
  ECE: "bg-violet-50 text-violet-700 border-violet-200",
  EE: "bg-amber-50 text-amber-700 border-amber-200",
  ME: "bg-emerald-50 text-emerald-700 border-emerald-200",
  CE: "bg-orange-50 text-orange-700 border-orange-200",
  AIML: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200",
  DS: "bg-teal-50 text-teal-700 border-teal-200",
};

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("") || "S";

const formatDate = (iso) => {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const StudentTable = ({ students = [], onDelete, deletingId = null }) => {
  const [confirmId, setConfirmId] = useState(null);

  if (students.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <Users className="h-6 w-6" />
        </div>
        <h3 className="text-sm font-semibold text-slate-900">
          No students found
        </h3>
        <p className="mt-1 max-w-sm text-xs text-slate-500">
          Try clearing your search or filters, or add a new student record to
          collegeDB.students.
        </p>
        <Link
          to="/students/add"
          className="mt-4 inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-indigo-700"
        >
          Add First Student
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-5 py-3.5">Roll No</th>
              <th className="px-5 py-3.5">Student</th>
              <th className="px-5 py-3.5">Branch</th>
              <th className="px-5 py-3.5">Semester</th>
              <th className="px-5 py-3.5">Email</th>
              <th className="px-5 py-3.5">Added</th>
              {onDelete && (
                <th className="px-5 py-3.5 text-right">Actions</th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 bg-white">
            {students.map((student) => {
              const badgeClass =
                branchBadgeColors[student.branch] ||
                "bg-slate-100 text-slate-700 border-slate-200";
              const isDeleting = deletingId === student._id;
              const isConfirming = confirmId === student._id;

              return (
                <tr
                  key={student._id}
                  className="transition hover:bg-slate-50/80"
                >
                  <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-700">
                    #{student.rollNo}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700">
                        {getInitials(student.name)}
                      </div>
                      <span className="font-medium text-slate-900">
                        {student.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeClass}`}
                    >
                      {student.branch}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-700">
                    Sem {student.semester}
                  </td>
                  <td className="px-5 py-3.5 text-slate-500">
                    {student.email ? (
                      <span className="text-slate-600">{student.email}</span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-slate-500">
                    {formatDate(student.createdAt)}
                  </td>

                  {onDelete && (
                    <td className="px-5 py-3.5 text-right">
                      {isConfirming ? (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            disabled={isDeleting}
                            onClick={async () => {
                              await onDelete(student._id);
                              setConfirmId(null);
                            }}
                            className="inline-flex items-center gap-1 rounded-md bg-red-600 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-red-700 disabled:opacity-60"
                          >
                            {isDeleting ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              "Confirm"
                            )}
                          </button>
                          <button
                            type="button"
                            disabled={isDeleting}
                            onClick={() => setConfirmId(null)}
                            className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-100"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5">
                          <Link
                            to={`/students/edit/${student._id}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                            title="Edit student"
                            aria-label={`Edit ${student.name}`}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => setConfirmId(student._id)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                            title="Delete student"
                            aria-label={`Delete ${student.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentTable;
