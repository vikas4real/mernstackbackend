const express = require("express");
const router = express.Router();

const {
  getUserById,
  getUser,
  updateUser,
  userPurchaseList,
  pushOrderInPurchaseList,
  getAllUsers,
} = require("../controllers/user");
const { isSignedIn, isAuthenticated, isAdmin } = require("../controllers/auth");
const { route } = require("./auth");

router.param("userId", getUserById);
router.get(
  "/user/:userId",
  isSignedIn,
  isAuthenticated,
  getUser
);
// router.get("/user/:userId", isSignedIn, isAuthenticated, getUser);
router.put("/user/:userId", isSignedIn, isAuthenticated, updateUser);
router.get(
   "/orders/user/:userId",
   isSignedIn,
   isAuthenticated,
   userPurchaseList
);
router.post(
   "/user/:userId",
   isSignedIn,
   isAuthenticated,
   pushOrderInPurchaseList
);

router.get("/allusers",isSignedIn, getAllUsers);
module.exports = router;
