const User = require("../models/user");
const { check, validationResult } = require("express-validator");
// var jwt = require("jsonwebtoken");
const { expressjwt } = require("express-jwt");
const jwt = require("jsonwebtoken");


//SignUP Controller
exports.signup =async (req, res) => {
   const errors = await validationResult(req);
   const { email } = req.body;
   if (!errors.isEmpty()) {
      return res.status(422).json({
         error: errors.array()[0].msg,
      });
   }
   const isfindUser = await User.findOne({ email: req.body.email });
   if (isfindUser) {
      return res.status(400).json({
         error: "User E-mail already exist",
      });
   } else {
      const user = new User(req.body);
      await user.save();
      res.json(user);
   }
};

//SignIn Controller
exports.signin = async (req, res) => {
   const errors = await validationResult(req);
   const { email, password } = req.body;
   if (!errors.isEmpty()) {
      return res.status(422).json({
         error: errors.array()[0].msg,
      });
   }
   try {
     const { email, password } = req.body;
      const user = await User.findOne({ email });
      // console.log(user);
     if (!user) {
       return res.status(400).json({
         error: "User E-mail doesn't exist",
       });
     }
     if (!user.authenticate(password)) {
       return res.status(401).json({
         error: "User E-mail or password does not match",
       });
     }
     const token = jwt.sign(
       { _id: user._id, email: user.email },
       process.env.SECRET,
       { expiresIn: "1h" }
      );
      console.log(token);
     res.cookie("token", token, { expire: new Date() + 9999 });
   //   res.cookie("token", token, { expire: new Date() + 9999 });
     // const { _id, fname, lname, email, role } = user[0];
   const { _id, fname, lname, email: userEmail, role } = user;
   return res.json({
     token,
     user: { _id, fname, lname, email: userEmail, role },
   });
   } catch (error) {
      res.status(500).json({
         error: "Internal Server Error"
      });
   }
};

//SignOut Controller
exports.signout = (req, res) => {
   res.clearCookie("token");
   res.json({
      message: "You have been Successfully signed out",
   });
};

//Protected Routes

//isSignedIn Controller
exports.isSignedIn = expressjwt({
  secret: process.env.SECRET,
  algorithms: ["HS256"],
  requestProperty: "auth",
});

//isAuthenticated Controller
exports.isAuthenticated = (req, res, next) => {
   console.log(req.profile);
   console.log(req.auth);
   let checker = req.profile && req.auth && req.profile._id == req.auth._id;
   if (!checker) {
      return res.status(403).json({
         error: "ACCESS DENIED",
      });
   }
   next();
};

//isAdmin Controller
exports.isAdmin = (req, res, next) => {
   if (req.profile.role === 0) {
      return res.status(403).json({
         error: "You are not ADMIN, ACCESS DENIED!",
      });
   }
   next();
};
