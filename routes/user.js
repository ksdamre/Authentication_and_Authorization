const express = require("express");

const router = express.Router();

const { login, signup } = require("../controllers/Auth");
const { auth, isStudent, isAdmin, isVisitor } = require("../middlewares/auth")

router.post("/login", login);
router.post("/signup", signup);

// testing protected routes for single middleware
router.get("/test", auth, (req, res) => {
    res.json({
        success: true,
        message: "Welcome to the Protected route for TESTS",
    });
});

// Protected route
router.get("/student", auth, isStudent, (req, res) => {
    res.json({
        success: true,
        message: "Welcome to the Protected Route for Students",
    });
});

router.get("/admin", auth, isAdmin, (req, res) => {
    res.json({
        success: true,
        message: "Welcome to the protected route for Admin"
    })
})

router.get("/visitor", auth, isVisitor, (req, res) => {
    res.json({
        success: true,
        message: "Welcome to the protected route for Visitor"
    })
})

// router.get("/getEmail", auth, async (res, req) => {
//     try {
//         const id = req.user.id;
//         console.log("id",id)
//         const user = await User.findOne({ id });

//         res.statusCode(200).json({
//             success: true,
//             user: user,
//             message: "Welcome to the Email ROute",
//         })
//     }
//     catch (error) {
//         res.status(500).json({
//             success: true,
//             error : error.message,
//             message : "Code fat gaya"

//         })
//     }
// });

module.exports = router;