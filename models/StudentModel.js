import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({
    name: { type: String },
    email: { type: String },
    password: { type: String },
});
const Student = mongoose.model("StudentData", StudentSchema)
export default Student;