import jwt from "jsonwebtoken";

// Middleware to authenticate JWT token
export function authenticateUser(req,res,next){
    // Get the Authorization header
    const authHeader=req.headers['authorization'];
    if (!authHeader) {
        return res.status(401).json({ message: "Access token missing" });
    } 
    // Extract token
    const token=authHeader && authHeader.split(" ")[1];
    if (!token) {
        return res.status(401).json({ message: "Access token missing" });
    } 

    // console.log(authHeader,"AuthHeader");
    // console.log(token,"Token");
   
    // Verify token
    jwt.verify(token, "SECRETKEY", (err, user) => {
        if (err) {
            return res.status(403).json({
                message: "Invalid or expired token"
            });
        }
        // Attach decoded user info to request object
        req.user = user;
        next();
    });
}

