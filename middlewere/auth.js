const JWT = require("jsonwebtoken");
require("dotenv").config();



exports.auth = (req, res, next) => {
    try {
        const token = req.body.token;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token Missing",
            });
        }

        try {
            const decode = JWT.verify(token, process.env.JWT_SECRET);
            console.log(decode);

            req.user = decode;
        } catch (error) {
            return res.status(401).json({
                success: false,
                message: "token is invalid"
            })
        }
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Something went wrong, while verifing the token"
        })
    }
}

exports.isStudent = (req, res) => {
    try {
        if (req.user.role !== "Student") {
            return res.status(401).json({
                success: true,
                message: "This is a protected route for Students"
            });
        }
        next();

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "User role is not maching"
        })
    }
}

exports.isAdmin = (req, res) => {
    try {
        if (req.user.role !== "Admin") {
            return res.status(401).json({
                success: false,
                message: "This is a protected route for Admin"
            });
        }
        next();

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "User role is not maching"
        })
    }
}