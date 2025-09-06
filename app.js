require("dotenv").config();
const mongoose= require("mongoose");
const express = require("express");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/user");
const categoryRoutes = require("./routes/category");
const productRoutes = require("./routes/product");
const orderRoutes = require("./routes/order");
const stripeRoutes = require("./routes/stripepayment");
const app = express();

//DB Connection
mongoose
   .connect(process.env.DATABASE, {
   })
   .then(() => {
      console.log("DB CONNECTED");
   })
   .catch(() => {
      console.log("DB CONNECTION FAILED");
   });

//Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(cors());

//My Routes
app.use("/api", authRoutes);
app.use("/api", userRoutes);
app.use("/api", categoryRoutes);
app.use("/api", productRoutes);
app.use("/api", orderRoutes);
app.use("/api", stripeRoutes);

//PORT
const port = process.env.PORT || 3000;
app.get("/", (req, res) => {
   res.send("Hello World this is Aditya here");
});
//Server Run Check
app.listen(port, () => {
   console.log(`App is running on port number ${port}`);
});
