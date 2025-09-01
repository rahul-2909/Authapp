const bcrypt = require("bcrypt");
const User = require("../model/user");
const JWT = require("jsonwebtoken");
require("dotenv").config();

// signup route handler

exports.signup = async (req, res) => {
    try {
        // get data
        const { name, email, password, role } = req.body;
        // check if user already exist
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "user already Exits"
            })
        }

        // secure password
        let hashedPassword;
        try {
            hashedPassword = await bcrypt.hash(password, 10)
        }
        catch (error) {
            return res.status(400).json({
                success: false,
                message: "Error in hashing password"
            })
        }

        // create user enrty
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        })

        res.status(200).json({
            success: true,
            message: "user created successfully",
        })
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "User cannote be registere place try again later"
        })
    }
}


exports.login = async (req, res) => {
    try {
        // data fetch
        const { email, password } = req.body;
        // validate aon email and password
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "please fill all the datails carefully"
            });
        }

        // check for register user
        let user = await User.findOne({ email });
        // if user is not registered
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User is not registered"
            })
        }

        const payload = {
            email: user.email,
            id: user._id,
            role: user.role,
        }
        // varify the password and generate JWT token
        if (await bcrypt.compare(password, user.password)) {
            // password match
            let token = JWT.sign(payload,
                process.env.JWT_SECRET, {
                expiresIn: "2h"
            });

            user = user.toObject();
            user.token = token;
            user.password = undefined;

            const options = {
                expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
                httpOnly: true,
            }

            res.cookie("token", token, options).status(200).json({
                success: true,
                token,
                user,
                message: "user loged in successfully",
            })
        } else {
            // password do not match
            return res.status(403).json({
                success: false,
                message: "password Incorrect"
            })
        }
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Login Failure"
        })
    }
}