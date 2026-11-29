
const userModel = require('../models/user')
const adminModel = require("../models/adminModel")
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken');
const cookie = require('cookie-parser');
const middlewear = require('../MiddleWear/authMiddle');

// const { default: Register } = require('../../Admin_FrontEnd/src/Components/Register');

// USER REGISTER AND LOGIN CODE

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill all fields"
            });
        }

        const existUser = await userModel.findOne({ email });

        if (existUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            })
        }


        const hasdedPassword = await bcrypt.hash(password, 10);

        await userModel.create({
            name,
            email,
            password: hasdedPassword
        })
        res.status(201).json({
            success: true,
            message: "User register successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Something is wrong"
        })
    }
}


const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.send({
                success: false,
                message: "Fill all Fields"
            })
        };

        const findUser = await userModel.findOne({ email });
        if (!findUser) {
            return res.status(400).json({
                success: false,
                message: "User not available"
            })
        }

        const match = await bcrypt.compare(password, findUser.password);
        if (!match) {
            return res.status(401).json({
                success: false,
                message: "password not match"
            })
        };


        const token = jwt.sign(
            {
                id: findUser._id,
                email: findUser.email,
            },
            process.env.JWT_KEY,
            {
                expiresIn: "1d",
            }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000,
        });
        return res.status(201).json({
            success: true,
            message: "User login successfully",
            token
        });

    } catch (error) {
        res.send({
            success: false,
            message: "something wrong please try again"
        })
    }
}

const logoutUser = async (req, res) => {
    res.clearCookie("token");
    res.status(200).json({
        success: true,
        message: "Logout successfully"
    });
};
// USER REGISTER AND LOGIN CODE

//ADMIN REGISTER AND LOGIN CODE

const adminRegister = async (req, res) => {

    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Invalid/missing data",
            })
        }



        const admin = await adminModel.findOne({ email });
        if (admin) {
            return res.status(409).json({
                success: false,
                message: "Admin already registered / duplicate email",
            })
        }
        const hashPassword = await bcrypt.hash(password, 10)
        await adminModel.create({
            name,
            email,
            password: hashPassword
        });
        res.status(201).json({
            success: true,
            message: "Admin Registered Successfully",
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server/database ki unexpected problem",
        })
    }
}

const adminLogin = async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Fill all fields",
            })
        }

        const admin = await adminModel.findOne({ email });
        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "You are not Registerd",
            })
        }

        const result = await bcrypt.compare(password, admin.password);
        if (!result) {
            return res.status(401).json({
                success: false,
                message: "Wrong Password",
            })
        }

        const token = jwt.sign({
            id: admin._id,
            email: admin.email,
        },
            process.env.JWT_KEY,
            {
                expiresIn: "1d"
            }
        );

        res.cookie("adminToken", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({
            success: true,
            message: "You are login ",
        })

    } catch (error) {
        res.send("something is wrong");
    }
}

module.exports = { registerUser, loginUser, logoutUser, adminRegister, adminLogin };