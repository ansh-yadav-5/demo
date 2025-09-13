// import UserModel from "../models/user.js"
// import bcryptjs from 'bcryptjs'
// import jwt from 'jsonwebtoken'


// const Register = async (req, res) => {
//     try {
//         const { Name, email, password, confirmPassword } = req.body;

//         // Check if all fields are provided
//         if (!Name || !email || !password || !confirmPassword) {
//             return res.status(400).json({ success: false, message: "All fields are required" });
//         }

//         // Confirm password check
//         if (password !== confirmPassword) {
//             return res.status(400).json({ success: false, message: "Passwords do not match" });
//         }

//         // Check if user already exists
//         const existingUser = await UserModel.findOne({ email });
//         if (existingUser) {
//             return res.status(409).json({ success: false, message: "User already exists, please login" });
//         }

//         // Hash password
//         const hashedPassword = await bcryptjs.hash(password, 10);

//         // Create new user (no profile field)
//         const newUser = new UserModel({
//             Name,
//             email,
//             password: hashedPassword
//         });

//         await newUser.save();

//         return res.status(201).json({
//             success: true,
//             message: "User registered successfully",
//             user: newUser
//         });

//     } catch (error) {
//         console.error(error);
//         return res.status(500).json({ success: false, message: "Internal server error" });
//     }
// };


// const Login=async(req,res)=>{
//     try{
//         const {email,password}=req.body
//         if (!email || !password) {
//             return res.status(404).json({ success: false, message: "all fields are required" });

//         }
//         const FindUser= await UserModel.findOne({email})

//         if (!FindUser) {
//             return res.status(404).json({ success: false, message: "no user found please register"})
//         }

//         const comparepassword= await bcryptjs.compare(password, FindUser.password)

//         if (!comparepassword) {
//             return res.status(400).json({ success: false, message: "invalid password"});
//         }
//         const token = jwt.sign({ userId: FindUser._id }, process.env.JWT_SECREATE);
//         res.cookie('token', token, {
//             httpOnly: true,
//             secure: false,
//             maxAge: 3 * 24 * 60 * 60 * 1000 // 3 days in milliseconds
//         })
//         res.status(200).json({ success: true, message: "Login successfully", user: FindUser, token})

//     }catch(error) {
//          console.log(error)
//         return res.status(500).json({success:false,message:"Inernal sever error"})

//     }
// }

// const Logout= async(req,res)=> {

//     try {
//         res.clearCookie('token')
//         res.status(200).json({ success: true, message: "Logout successfully"})

//     } catch (error){
//         console.log(error)
//         return res.status(500).json({success:false,message:"Inernal sever error"})

//     }
// }
// export {Register, Login,Logout}




const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserModel = require("../Models/User.js");


const signup = async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body;

        // Check if user exists
        const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                message: "User already exists, you can login",
                success: false
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Save new user
        const newUser = new UserModel({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        return res.status(201).json({
            message: "User registered successfully",
            success: true
        });

    } catch (err) {
        console.error("Register Error:", err); // 👈 Add this
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};






const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
                success: false
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password",
                success: false
            });
        }

        // ✅ generate JWT
        const token = jwt.sign(
            { id: user._id, email: user.email },
            process.env.JWT_SECRET || "mysecretkey",
            { expiresIn: "1h" }
        );

        return res.status(200).json({
            message: "Login successful",
            success: true,
            token,   // 👈 token will now show in response
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (err) {
        console.error("Login Error:", err);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};



module.exports = {
    signup,
    login
}