import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

const getErrorMessage = (error) => {
  return (
    error?.response?.data?.message ||
    error?.message ||
    "Something went wrong. Please try again."
  );
};

export const getStudents = async (params = {}) => {
  try {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, value]) => value !== "" && value != null)
    );
    const { data } = await api.get("/students", { params: cleanParams });
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error });
  }
};

export const getStudentStats = async () => {
  try {
    const { data } = await api.get("/students/stats");
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error });
  }
};

export const getStudentById = async (id) => {
  try {
    const { data } = await api.get(`/students/${id}`);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error });
  }
};

export const createStudent = async (payload) => {
  try {
    const { data } = await api.post("/students", payload);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error });
  }
};

export const updateStudent = async (id, payload) => {
  try {
    const { data } = await api.put(`/students/${id}`, payload);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error });
  }
};

export const deleteStudent = async (id) => {
  try {
    const { data } = await api.delete(`/students/${id}`);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error });
  }
};
