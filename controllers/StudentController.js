import Student from "../models/StudentModel.js"
import { validationResult } from "express-validator"

const StudentController = {
    async getAllStudent(req, res) {
        try {
            const search = req.query.search || "";
            const sort = req.query.sort || "";
            const page = req.query.page || 1;
            const limit = req.query.limit || 5;
            const skip = (page - 1) * limit;
            const total = await Student.countDocuments();
            const totalPage = Math.ceil(total / limit);

            let sortvalue = 1;

            if (sort) {
                if (sort == "D" || sort == "d") {
                    sortvalue = -1
                }
                else {
                    sortvalue = 1;
                }
            }

            const data = await Student.find({
                name: { $regex: search, $options: "i" }
            })
                .sort({ name: sortvalue })
                .skip(skip)
                .limit(limit)
            return res.status(200).json({ message: "Data Got Sucessfully", data, page, limit, total, totalPage })
        } catch (error) {
            return res.status(400).json({ message: error.message })
        }
    },
    async createStudent(req, res) {
        try {
            const error = validationResult(req)
            if (error.array().length != 0) {
                return res.json(error.array())
            }
            const data = await Student.create(req.body)
            return res
                .status(201)
                .json({ message: "Student Created Sucessfully..", data })
        } catch (error) {
            return res.status(400).json({ message: error.message })

        }
    },
    async deleteStudent(req, res) {
        try {
            const { id } = req.params;
            const data=await Student.findByIdAndDelete(id);
            return res.status(201).json({message:"Student Data Deleted Successfully.",data})
        } catch (error) {
            return res.status(400).json({message:error.message});
        }
    },
    async updateStudents(req,res){
        try {
           const {id}=req.params;
           const data= await Student.findByIdAndUpdate(id,req.body)
            return res.status(200).json({message:"Student Data Updated Succesfully..",data});
        } catch (error) {
            return res.status(400).json({message:error.message});
        }    
    },

    async updateStudent(req,res){
        try {
            const {id}=req.params;
            const data=await Student.findOneAndReplace({_id:id},req.body);
            return res.status(200).json({message:"Student's Data Changed Successfully....",data});
        } catch (error) {
            
        }
    }
}

export default StudentController;