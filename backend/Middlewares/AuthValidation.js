
// import jwt from 'jsonwebtoken'
// import UserModel from '../models/user.js';

// const isAdmin=async(req,res,next)=> {
//     try {
//         const token= req.cookies.token
//         if (!token) {
//             return res.status(401).json({ message: 'Unauthorized: No Token Provided'});
//         }
//         const decoded= jwt.verify(token,process.env.JWT_SECREATE)
//         const user= await UserModel.findById(decoded.userId)

//         if (!user) {
//             return res.status(403).json({ success:false,  message: 'Unauthorized: User not Found'});
//        }
//         if (user.role != 'admin') {
//             return res.status(403).json({ success:false, message: 'Unauthorized: User is not Admin'});

//         }
//         next()
        
//     } catch (error) {
//        console.log(error)
//         return res.status(500).json({success:false,message:"Inernal sever error"})
//     }
// }


// const isLogin=async(req,res,next)=>{
//   try {
//         const token= req.cookies.token
//         if (!token) {
//             return res.status(401).json({ message: 'Unauthorized: No Token Provided'});
//         }
//         const decoded= jwt.verify(token,process.env.JWT_SECREATE)
//         const user= await UserModel.findById(decoded.userId)

//         if (!user) {
//             return res.status(403).json({ success:false,  message: 'Unauthorized: User not Found'});
//        }
        
//         req.user=user
//         next()
        
//     } catch (error) {
//        console.log(error)
//         return res.status(500).json({success:false,message:"Inernal sever error"})
//     }
// }

// export {isAdmin,isLogin} 




const Joi = require('joi');

const signupValidation = (req, res, next) => {
    const schema = Joi.object({
        name: Joi.string().min(3).max(100).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(4).max(100).required(),
        confirmPassword: Joi.string().valid(Joi.ref("password")).required()
            .messages({
                "any.only": "Confirm password must match password"
            })
    });

    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
        return res.status(400).json({
            message: "Bad request",
            errors: error.details.map(err => err.message) // more readable errors
        });
    }

    next();
};



const loginValidation = (req, res, next) => {
    const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(4).max(100).required()
    });
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400)
            .json({ message: "Bad request", error })
    }
    next();
}
module.exports = {
    signupValidation,
    loginValidation
}