const jwt = require("jsonwebtoken");

const adminMiddle = (req, res, next) =>{
    try{
    const token = req.cookies.adminToken;
    console.log("Admin Token:", token);
    if(!token){
        return res.status(401).json({
            success: false,
            message: "Login first at Admin",
        });
    }

   const decoded = jwt.verify(token, process.env.JWT_KEY);

    req.admin = decoded;
    next()
    
} catch(error){
    return res.status(401).json({
        success: false,
        message: "Invalid or expired admin token",
    });
  }
}

module.exports = adminMiddle;