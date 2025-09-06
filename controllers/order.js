const { Order, Cart } = require("../models/order");
const user = require("../models/user");

//Create Order
exports.createOrder = async(req, res) => {
   req.body.order.user = req.profile;
   try {
      const order = new Order(req.body.order);
      const savedOrder = await order.save();
      res.json(savedOrder);
   } catch (error) {
      return res.status(400).json({
         error: "Failed to save order in DataBase!!",
      });
   }
};
//Get All User Orders ---- For individual users
exports.getAllUserOrders = async (req, res) => {
   try {
   let sortBy = req.query.sortBy ? req.query.sortBy : "_id";
      const order = await Order.find({ user: req.profile._id }).populate("user", "_id email").sort([sortBy, "desc"])
      if (!order) {
         return res.status(400).json({
           error: "No Orders found in DataBase!!",
         });
      }
      res.status(200).json(order)
   } catch (error) {
      return res.status(400).json({
         message: error.message
      })
   }
};

//GetOrderByID controller
exports.getOrderById = async (req, res, next, id) => {
   try {
      const order = await Order.findById(id)
         .populate("products.product", "name price");
      if (!order) {
         return res.status(404).json({
            error: "Order not found",
         });
      }
      req.order = order;
      next();
   } catch (error) {
      return res.status(500).json({
         error: "Internal Server Error",
      });
   }
};

//Get All Orders --- Actually used by admin
exports.getAllOrders = (req, res) => {
   try {
   let sortBy = req.query.sortBy ? req.query.sortBy : "_id";
   } catch (error) {
      return res.status(400).json({ message: error.message });
   }
   Order.find()
      .populate("user", "_id fname lname email")
      .sort([[sortBy, "desc"]])
      .exec((err, orders) => {
         if (err) {
            return res.status(400).json({
               error: "No Orders found in DataBase!!",
            });
         }

         res.json(orders);
      });
};

//Get Order Status
exports.getOrderStatus = async(req, res) => {
   res.json(Order.schema.path("status").enumValues);
};

//Update Order Status
exports.updateOrderStatus = async (req, res) => {
   try {
      const order = await Order.update({ _id: req.body.orderId }, { $set: { status: req.body.status } })
      if (!order) {
         return res.status(400).json({
            error: "Cannot update order status!!",
         })
      }
      res.status(200).json(order);
   } catch (error) {
      return res.status(400).json({ message: error.message });
   }
};
