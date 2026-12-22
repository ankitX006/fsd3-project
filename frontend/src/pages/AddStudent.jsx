import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import StudentForm from "../components/StudentForm.jsx";
import { createStudent } from "../services/student.service.js";

const AddStudent = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (payload) => {
    setIsSubmitting(true);
    setError("");
    try {
      await createStudent(payload);
      navigate("/students", {
        state: { notice: `${payload.name} (#${payload.rollNo}) was added.` },
      });
    } catch (err) {
      setError(err.message);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Link
        to="/students"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Students</span>
      </Link>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6 border-b border-slate-200 pb-4">
          <h2 className="text-base font-semibold text-slate-900">
            New Student Record
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Enter student information to insert a document into{" "}
            <code className="font-mono">collegeDB.students</code>.
          </p>
        </div>

        <StudentForm
          onSubmit={handleSubmit}
          onCancel={() => navigate("/students")}
          submitLabel="Add Student"
          isSubmitting={isSubmitting}
          error={error}
        />
      </div>
    </div>
  );
};

export default AddStudent;
