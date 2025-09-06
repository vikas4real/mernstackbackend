const Product = require("../models/product");
const Category = require("../models/category");
const formidable = require("formidable");
const _ = require("lodash");
const fs = require("fs");

exports.getallProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    return res.status(400).json({
      error: "No Products Found",
    });     
  }
};

// Get Product By ID
exports.getProductById = async (req, res, next, id) => {
   try {
      const product = await Product.findById(id);
      if (!product) {
         return res.status(400).json({
            error: "Product not found",
         });
      }
      req.product = product;
      next();
   } catch (error) { 
      return res.status(500).json({
         error: "Internal Server Error",
      });
   }
};

// Create Product
exports.createProduct = async (req, res) => {
   // let form = new formidable.IncomingForm();
   // form.keepExtensions = true;

   // form.parse(req, (err, fields, file) => {
   //    if (err) {
   //       return res.status(400).json({
   //          error: "Image file not supported",
   //       });
   //    }
   //    // Fields restrictions
   //    const { name, price, description, category, stock } = fields;
   //    if (!name || !price || !description || !category || !stock) {
   //       return res.status(400).json({
   //          error: "Please enter all fields!!",
   //       });
   //    }

   //    let product = new Product(fields);

   //    // File Handling
   //    if (file.product_image) {
   //       if (file.product_image.size > 2097152) {
   //          return res.status(400).json({
   //             error: "File Size is greater than 2 MB",
   //          });
   //       }
   //       product.product_image.data = fs.readFileSync(file.product_image.path);
   //       product.product_image.contentType = file.product_image.type;
   //    }

   //    //Saving to the dataBase
   //    product.save((err, product) => {
   //       if (err) {
   //          return res.status(400).json({
   //             error: "Unable to save product in DataBase",
   //          });
   //       }
   //       res.json(product);
   //    });
   // });
   const { name, price, description, category, stock, product_image } = req.body;
   if (!name || !price || !description || !category || !stock || !product_image) {
      return res.status(400).json({
         error: "Please enter all fields!!",
      });
   }
   const product = new Product(req.body);
   try {
      const savedProduct = await product.save();
      res.json(savedProduct);
   } catch (error) {
      return res.status(400).json({
         error: "Unable to save product in DataBase",
      });
   }
};

// Get Product
exports.getProduct = async (req, res) => {
   req.product.photo = undefined;
   return res.json(req.product);
};
// Middleware to handle image optimization
exports.product_image = async (req, res, next) => {
   if (req.product.product_image.data) {
      res.set("Content-Type", req.product.product_image.contentType);
      return res.send(req.product.product_image.data);
   }
   next();
};

// Update Product
exports.updateProduct = async (req, res) => {
   try {
      const { name, price, description, category, stock, product_image } = req.body;
      if (!name || !price || !description || !category || !stock || !product_image) {
         return res.status(400).json({
            error: "Please enter all fields!!",
         });
      }
      const product = new Product(req.body);
      const savedProduct = await product.save();
      res.json(savedProduct);
   } catch (error) {
      return res.status(400).json({
         error: "Unable to save product in DataBase",
      });
   }
   // let form = new formidable.IncomingForm();
   // form.keepExtensions = true;

   // form.parse(req, (err, fields, file) => {
   //    if (err) {
   //       return res.status(400).json({
   //          error: "Image file not supported",
   //       });
   //    }
   //    //Updation Code
   //    let product = req.product;
   //    product = _.extend(product, fields);

   //    // File Handling
   //    if (file.product_image) {
   //       if (file.product_image.size > 2097152) {
   //          return res.status(400).json({
   //             error: "File Size is greater than 2 MB",
   //          });
   //       }
   //       product.product_image.data = fs.readFileSync(file.product_image.path);
   //       product.product_image.contentType = file.product_image.type;
   //    }

   //    //Saving to the dataBase
   //    product.save((err, product) => {
   //       if (err) {
   //          return res.status(400).json({
   //             error: "Unable to update product in DataBase",
   //          });
   //       }
   //       res.json(product);
   //    });
   // });
};

// Delete Product

exports.deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.product._id);

    if (!deletedProduct) {
      return res.status(404).json({
        error: "Product not found",
      });
    }

    res.json({
      message: `Product "${deletedProduct.name}" deleted successfully`,
    });
  } catch (error) {
    res.status(400).json({
      error: "Product deletion failed!!",
      message: error.message,
    });
  }
};

//Listing of Product
exports.productListing = async(req, res) => {
   try {
      let limit = req.query.limit ? parseInt(req.query.limit) : 24;
      let sortBy = req.query.sortBy ? req.query.sortBy : "_id";
      const products = await Product.find()
         // .select("-product_image")
         .populate("category")
         .sort([[sortBy, "asc"]])
         .limit(limit);
      if (!products) {
         return res.status(400).json({
            error: "No Proucts Found",
         });
      }  
      return res.status(200).json({ products });
   } catch (error) {
      return res.status(400).json({ message: error.message });
   }
};

//<------ Get products by individual category -------->
exports.getProductsMac = async (req, res) => {
   try {
       let sortBy = req.query.sortBy ? req.query.sortBy : "_id";
       const products = await Product.find({ category: "605e0858bc9a75065f5f21e8" })
         // .select("-product_image")
         .populate("category")
         .sort([[sortBy, "asc"]]);
       res.status(200).json({ products });
   } catch (error) {
       res.status(400).json({
           error: "No Products Found",
       });
   }
};

exports.getProductsIphone = async (req, res) => {
   try {
       let sortBy = req.query.sortBy ? req.query.sortBy : "_id";
       const products = await Product.find({ category: "609273c326db5707c2064e14" })
         // .select("-product_image")
         .populate("category")
         .sort([[sortBy, "asc"]]);
       res.status(200).json({ products });
      
   } catch (error) {
      res.status(400).json({
         error: "No Proucts Found",
      });
   }
};

      

exports.getProductsIpad = async (req, res) => {
   try {
       let sortBy = req.query.sortBy ? req.query.sortBy : "_id";
       const products = await Product.find({ category: "609273c826db5707c2064e15" })
         // .select("-product_image")
         .populate("category")
         .sort([[sortBy, "asc"]]);
       res.status(200).json({ products });
   } catch (error) {
      res.status(400).json({
         error: "No Proucts Found",
      });
   }
};

exports.getProductsWatch = async (req, res) => {
   try {
       let sortBy = req.query.sortBy ? req.query.sortBy : "_id";
       const products = await Product.find({ category: "605e087fbc9a75065f5f21ea" })
         // .select("-product_image")
         .populate("category")
         .sort([[sortBy, "asc"]]);
       res.status(200).json({ products });
   } catch (error) {
      res.status(400).json({
         error: "No Proucts Found",
      });
   }
};

exports.getProductsAccessories = async (req, res) => {
   try {
       let sortBy = req.query.sortBy ? req.query.sortBy : "_id";
       const products = await Product.find({ category: "60996179f81d5007b82dcb6f" })
         // .select("-product_image")
         .populate("category")
         .sort([[sortBy, "asc"]]);
       res.status(200).json({ products });
   } catch (error) {
       res.status(400).json({
           error: "No Proucts Found",
       });
   }
};
   

// Get All Unique Categories
exports.getAllUniqueCategories = async (req, res) => {
   try {
       const category = await Product.distinct("category", {});
       res.json(category);
   } catch (err) {
       res.status(400).json({
           error: "No Category Found!!",
       });
   }
};

// Get All Unique Categories
exports.getAllUniqueCategories = async (req, res) => {
   try {
       const category = await Product.distinct("category", {});
       res.json(category);
   } catch (err) {
       res.status(400).json({
           error: "No Category Found!!",
       });
   }
};

// Updating Stock
exports.updateStock = (req, res, next) => {
   let myOperation = req.body.order.products.map((prod) => {
      return {
         updateOne: {
            filter: { _id: prod._id },
            update: { $inc: { stock: -prod.count, sold: +prod.count } },
         },
      };
   });
   Product.bulkWrite(myOperation, {}, (err, products) => {
      if (err) {
         return res.status(400).json({
            error: "Bulk Operation Failed",
         });
      }
      next();
   });
};

