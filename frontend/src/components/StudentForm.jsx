import { useState } from "react";
import { AlertCircle, Loader2, Save } from "lucide-react";

const BRANCH_OPTIONS = ["CSE", "IT", "ECE", "EE", "ME", "CE", "AIML", "DS"];
const SEMESTER_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8];

const StudentForm = ({
  initialValues,
  onSubmit,
  onCancel,
  submitLabel = "Save Student",
  isSubmitting = false,
  error = "",
}) => {
  const [formData, setFormData] = useState({
    rollNo: initialValues?.rollNo ?? "",
    name: initialValues?.name ?? "",
    branch: initialValues?.branch ?? "CSE",
    semester: initialValues?.semester ?? 1,
    email: initialValues?.email ?? "",
  });
  const [validationError, setValidationError] = useState("");

  const availableBranches =
    formData.branch && !BRANCH_OPTIONS.includes(formData.branch)
      ? [formData.branch, ...BRANCH_OPTIONS]
      : BRANCH_OPTIONS;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValidationError("");
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const rollNo = Number(formData.rollNo);
    const semester = Number(formData.semester);
    const name = formData.name.trim();
    const branch = formData.branch.trim().toUpperCase();
    const email = formData.email.trim();

    if (!formData.rollNo || Number.isNaN(rollNo) || rollNo < 1) {
      setValidationError("Please enter a valid positive roll number.");
      return;
    }

    if (!name) {
      setValidationError("Student name is required.");
      return;
    }

    if (!branch) {
      setValidationError("Branch is required.");
      return;
    }

    if (Number.isNaN(semester) || semester < 1 || semester > 8) {
      setValidationError("Semester must be between 1 and 8.");
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setValidationError("Please enter a valid email address.");
      return;
    }

    onSubmit({ rollNo, name, branch, semester, email });
  };

  const displayError = validationError || error;

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {displayError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{displayError}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="rollNo"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Roll Number <span className="text-red-500">*</span>
          </label>
          <input
            id="rollNo"
            name="rollNo"
            type="number"
            min="1"
            step="1"
            required
            value={formData.rollNo}
            onChange={handleChange}
            placeholder="e.g. 104"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Rahul Sharma"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="branch"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Branch <span className="text-red-500">*</span>
          </label>
          <select
            id="branch"
            name="branch"
            value={formData.branch}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            {availableBranches.map((branch) => (
              <option key={branch} value={branch}>
                {branch}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="semester"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Semester <span className="text-red-500">*</span>
          </label>
          <select
            id="semester"
            name="semester"
            value={formData.semester}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            {SEMESTER_OPTIONS.map((sem) => (
              <option key={sem} value={sem}>
                Semester {sem}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          Email Address{" "}
          <span className="text-xs font-normal text-slate-400">(optional)</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="e.g. rahul@gmail.com"
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
          >
            Cancel
          </button>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              <span>{submitLabel}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default StudentForm;
