const authorizeRole = (...allowedRoles) => {
    return (req,res,next) =>{
        try {
            const userRole =req.user.role;
            if(!allowedRoles.includes(userRole)) {
                return res.status(403).json({
                    success: false,
                    message: "Access Denied"
                });
            }
            next();
        }
        catch(error) {
            console.log(`Role Middleware Error: ${error}`);
            return res.status(500).json({
                success: false,
                message: "Internal server Error"
            });
        }
    };
};

module.exports = authorizeRole;