const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");

const { loginUser, getProfile, updateProfile, deleteUser, logoutUser, assignRole } = require("../controllers/login");

router.post("/login", loginUser);
router.get("/profile", authMiddleware, getProfile);
router.put("/updateProfile", authMiddleware, updateProfile);
router.delete("/deleteUser", authMiddleware, authorizeRole("admin"), deleteUser);
router.post("/logout", authMiddleware, logoutUser)


router.get(
    "/admin",
    authMiddleware,
    authorizeRole("admin"),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Welcome Admin"
        });
    }
);

router.put(
    "/assign-role/:userId",
    authMiddleware,
    authorizeRole("admin"),
    assignRole
);

module.exports = router;