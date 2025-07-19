import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connecté à MongoDB");
    process.exit(1);
  } catch (error) {
    console.error("Erreur de connexion MongoDB : ", error);
  }
};

export default connectDB;
