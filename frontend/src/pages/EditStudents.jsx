import { useEffect, useState } from "react";
import { AlertCircle, ArrowLeft, Loader2 } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import StudentForm from "../components/StudentForm.jsx";
import { getStudentById, updateStudent } from "../services/student.service.js";

const EditStudents = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    const fetchStudent = async () => {
      setLoading(true);
      setLoadError("");
      try {
        const response = await getStudentById(id);
        if (active) setStudent(response.data);
      } catch (err) {
        if (active) setLoadError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchStudent();
    return () => {
      active = false;
    };
  }, [id]);

  const handleSubmit = async (payload) => {
    setIsSubmitting(true);
    setSubmitError("");
    try {
      await updateStudent(id, payload);
      navigate("/students", {
        state: { notice: `${payload.name} (#${payload.rollNo}) was updated.` },
      });
    } catch (err) {
      setSubmitError(err.message);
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

      {loading ? (
        <div className="flex min-h-[260px] items-center justify-center rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-2.5 text-sm text-slate-500">
            <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
            <span>Loading student details...</span>
          </div>
        </div>
      ) : loadError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-semibold">Could not load student</p>
              <p className="mt-1">{loadError}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 border-b border-slate-200 pb-4">
            <h2 className="text-base font-semibold text-slate-900">
              Edit {student?.name}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Update fields and save changes to{" "}
              <code className="font-mono">collegeDB.students</code>.
            </p>
          </div>

          <StudentForm
            key={student?._id}
            initialValues={student}
            onSubmit={handleSubmit}
            onCancel={() => navigate("/students")}
            submitLabel="Update Student"
            isSubmitting={isSubmitting}
            error={submitError}
          />
        </div>
      )}
    </div>
  );
};

export default EditStudents;
