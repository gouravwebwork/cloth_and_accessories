const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) =>{
    try{
        const GETTOKEN = req.cookies.token;

        if(!GETTOKEN){
            return res.status(401).json({
                success: false,
                message: "Please login first"
            });
        }

        const decoded = jwt.verify(
            GETTOKEN,
            process.env.JWT_KEY
        );

         req.user = decoded;

         next();


    } catch(error){
         return res.status(401).json({
            success: false,
            message: "invaled token"
         });
    }
};

module.exports = authMiddleware;