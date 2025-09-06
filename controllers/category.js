const Category = require("../models/category");

exports.getCategoryById =async(req, res, next, id) => {
   try {
      const category = await Category.findById(id);
      if (!category) {
         return res.status(404).json({
            error: "Category not found",
         });
      }
      req.category = category;
      next();
   } catch (error) {
      return res.status(500).json({
         error: "Internal Server Error",
      });
   }
};


exports.createCategory = async (req, res) => {
   try {
      const category = new Category(req.body);
      const savedCategory = await category.save();
      res.json({ category: savedCategory });
   } catch (error) {
      return res.status(400).json({
         error: "Not able to save category in Database",
      });
   }
};

exports.getCategory = (req, res) => {
   return res.json(req.category);
};

exports.getCategory = (req, res) => {
   return res.json(req.category);
};

exports.getAllCategories = async (req, res) => {
   try {
      const categories = await Category.find();
      res.json(categories);
   } catch (error) {
      return res.status(400).json({
         error: "There are no Categories",
      });
   }
};


exports.updateCategory = async (req, res) => {
   const category = req.category;
   category.name = req.body.name;
   try {
      const updatedCategory = await category.save();
      res.json(updatedCategory);
   } catch (error) {
      return res.status(400).json({
         error: "Not able to Update Category",
      });
   }
};

exports.deleteCategory = async (req, res) => {
   const category = req.category;
   try {
      await category.remove();
      res.json({
         message: `Successfully deleted ${category.name} category`,
      });
   } catch (error) {
      return res.status(400).json({
         error: "Not able to delete category",
      });
   }
};

exports.deleteCategory = async (req, res) => {
   const category = req.category;
   try {
      await category.remove();
      res.json({
         message: `Successfully deleted ${category.name} category`,
      });
   } catch (error) {
      return res.status(400).json({
         error: "Not able to delete category",
      });
   }
};

