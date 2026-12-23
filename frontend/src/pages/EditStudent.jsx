import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import StudentForm from "../components/StudentForm";
import { getStudentById, updateStudent } from "../services/student.service";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const data = await getStudentById(id);
        setStudent(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setFetching(false);
      }
    };

    fetchStudent();
  }, [id]);

  const handleSubmit = async (studentData) => {
    await updateStudent(id, studentData);

    navigate("/students");
  };

  if (fetching) {
    return <p className="p-8 text-center">Loading student...</p>;
  }

  if (!student) {
    return (
      <div>
        <p className="mb-4 text-red-500">{error || "Student not found"}</p>

        <Link to="/students" className="text-blue-600">
          Back to Students
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link to="/students" className="text-sm text-blue-600">
        ← Back to Students
      </Link>

      <h1 className="my-5 text-2xl font-bold text-slate-800">Edit Student</h1>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <StudentForm initialData={student} onSubmit={handleSubmit} />
      </div>
    </div>
  );
}

export default EditStudent;
