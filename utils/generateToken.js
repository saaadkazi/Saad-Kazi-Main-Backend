const jwt = require("jsonwebtoken");
const generateToken = (id, tokenVersion,role) => {
    return jwt.sign(
        { 
            id,
            tokenVersion,
            role
        },
        process.env.jwt_secret,
        { expiresIn: "7d" }
    );
};

module.exports = generateToken;

