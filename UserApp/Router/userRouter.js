const router = require('express').Router();
const userController = require('../Controller/userController');

router.post("/create", userController.createUser);
router.get("/allusers", userController.getAllUsers);
router.get("/user/:id", userController.getUserById);
router.put("/update/:id", userController.updateUser);
router.delete("/delete/:id", userController.deleteUser);

module.exports = router;