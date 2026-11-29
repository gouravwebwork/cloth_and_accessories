const express = require('express');
const {registerUser, loginUser, logoutUser,  adminRegister, adminLogin} = require('../controllers/authController');
const middlewear = require('../MiddleWear/authMiddle');
const adminMiddleWear = require('../MiddleWear/adminMiddlewear');


const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get('/logout', logoutUser);

router.get("/check-auth", middlewear, (req, res) => {
    res.status(200).json({
        success: true
    });
});

router.get('/admin/profile', adminMiddleWear, (req, res)=>{
    res.status(200).json({
        success: true,
        login: req.admin,
    })
})

router.post("/admin/register", adminRegister)
router.post("/admin/login", adminLogin);




module.exports = router;