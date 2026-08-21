const jwt=require("jsonwebtoken");

const jwtMiddleware = (req,res,next)=>{
    try{
        const authHeader = req.headers.authorization;
        if(!authHeader){
            return res.status(401).json({message:"authorization header missing"});
        }
        const token = authHeader .split(" ")[1];
        if(!token){
            return res.status(401).json({message:"token missing"});
        }
        const decoded = jwt.verify(token,process.env.jwt_secret);
        req.user=decoded;
        next();
    } catch(error){
        console.error("JWT Middleware Error:", error);
        res.status(401).json({message:"invalid token"});

    }
}
module.exports=jwtMiddleware;