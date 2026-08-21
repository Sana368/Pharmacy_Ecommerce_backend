const Category = require("../models/categoryModel");

// Add Category
exports.addCategory = async (req, res) => {
  try {
    const { categoryName, description } = req.body;

    const exist = await Category.findOne({ categoryName });

    if (exist) {
      return res.status(400).json({ message: "Category already exists" });
    }

    const newCategory = new Category({
      categoryName,
      description: description || "",
    });

    await newCategory.save();

    res.status(201).json(newCategory);
  } catch (err) {
    console.error("Add Category Error:", err);
    res.status(500).json({ message: err.message || "Internal server error" });
  }
};

// Get Categories
exports.getCategories = async (req, res) => {
  try {
    const data = await Category.find().sort({ createdAt: -1 });

    res.status(200).json(data);
  } catch (err) {
    console.error("Get Categories Error:", err);
    res.status(500).json({ message: err.message || "Internal server error" });
  }
};

// Update Category
exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { categoryName, description } = req.body;

    const updated = await Category.findByIdAndUpdate(
      id,
      {
        categoryName,
        description,
      },
      { new: true }
    );

    res.status(200).json(updated);
  } catch (err) {
    console.error("Update Category Error:", err);
    res.status(500).json({ message: err.message || "Internal server error" });
  }
};

// Delete Category
exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    await Category.findByIdAndDelete(id);

    res.status(200).json({ message: "Deleted Successfully" });
  } catch (err) {
    console.error("Delete Category Error:", err);
    res.status(500).json({ message: err.message || "Internal server error" });
  }
};