import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error(
      "MONGO_URI is not defined. Copy backend/.env.example to backend/.env and set your MongoDB Atlas connection string."
    );
  }

  const conn = await mongoose.connect(uri);
  console.log(
    `MongoDB connected: ${conn.connection.host} (db: ${conn.connection.name})`
  );
};

export default connectDB;
