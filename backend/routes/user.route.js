const express = require("express");
const router = express.Router();
const  { body } = require("express-validator");

const { authUser } = require("../middlewares/auth.middleware");

const userController = require("../Controllers/user.controller")


router.post("/register",[body("email").isEmail().withMessage('Invalid Email'),
    
    body('username').isLength({ min: 3 }).withMessage('username must be at least 3 characters long'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')],
     userController.registerUser);    



    router.post('/login',[
    body('email').isEmail().withMessage('invalid Email'),
    body('password').isLength({min: 6}).withMessage('password wrong')
],
userController.loginUser

) 

router.get('/logout', authUser, userController.userlogout) 


router.get('/profile', authUser , userController.getUserProfile)

module.exports = router;


