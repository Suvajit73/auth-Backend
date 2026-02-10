const jwt = require('jsonwebtoken')

const verifyToken = (req,res,next) => {

    const authHeader = req.headers.authorization
    if(!authHeader){
        return res.json("No Token provided")
    }

    const token = authHeader.split("")[1]

    jwt.verify(token,JWT_SICRET,(err,decoded) =>{
        if(err){
            return res.json("Token Not valied")
        }
        req.user = decoded
        next();
    })
}
module.exports = verifyToken;