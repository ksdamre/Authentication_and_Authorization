const jwt = require("jsonwebtoken");

require("dotenv").config();

exports.auth = (req, res, next) => {
    try {
        // Step 1: Extract JWT token

        const authHeader = req.header("Authorization");

        const token =
            req.cookies?.token ||
            req.body?.token ||
            (authHeader?.startsWith("Bearer ")
                ? authHeader.slice(7)
                : undefined);

        // Step 2: Check whether token exists

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token Missing"
            });
        }

        // Step 3: Verify JWT token

        const payload = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Step 4: Attach user information

        req.user = payload;

        // Step 5: Move to next middleware

        next();

    } catch (error) {

        console.error(error);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};

// Both student and admin role use for Authorization
// For student role
exports.isStudent = (req, res, next) => {
    try {
        if (req.user.role !== "Student") {
            return res.status(401).json({
                success: false,
                message: "This is a protected route for students"
            })
        }
        next();
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: 'User Role is not Matching'
        })
    }
}

// For Admin role
exports.isAdmin = (req, res, next) => {
    try {
        if (req.user.role !== "Admin") {
            return res.status(401).json({
                success: false,
                message: "This is a protected route for Admin"
            })
        }
        next();
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: 'User Role is not Matching'
        })
    }
}

// For Visitor Role
exports.isVisitor = (req, res, next) => {
    try {
        if (req.user.role !== "Visitor") {
            return res.status(401).json({
                success: false,
                message: "This is a protected route for Visitor"
            })
        }
        next();
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: 'User Role is not Matching'
        })
    }
}