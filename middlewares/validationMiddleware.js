import { body } from "express-validator";

const validation = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage("Name is Required!!")
        .isLength({ min: 2 })
        .withMessage("Name Should Contain Minimum 2  Characters.."),
    body('email')
        .trim()
        .notEmpty()
        .withMessage("Email is Required!!")
        .isEmail()
        .withMessage("Enter Valid Email"),
    body('password')
        .trim()
        .notEmpty()
        .withMessage("Password is Required!!")
        .isLength({ min: 8 })
        .withMessage("Password must be atleast 8 characters")
        .isStrongPassword()
        .withMessage("Password must contain at least one uppercase , one lowercase , one number and one special character")
];

export default validation;