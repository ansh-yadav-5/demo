// import express from "express";
// import { Register,Login, Logout } from "../Controllers/Auth.controller.js";

// const AuthRoutes = express.Router();

// AuthRoutes.post("/register",  Register);
// AuthRoutes.post("/login",Login)
// AuthRoutes.post("/logout",Logout)


// export default AuthRoutes;


const { signup, login } = require('../Controllers/Auth.controller.js');
const { signupValidation, loginValidation } = require('../Middlewares/AuthValidation.js');

const router = require('express').Router();

router.post('/login', loginValidation, login);
router.post('/register', signupValidation, signup);

module.exports = router;