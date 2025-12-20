const mongoose = require('mongoose'); // เพิ่มด้านบน
const Category = require('../models/Category');
const Product = require('../models/Product');

// POST /category
exports.createCategory = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Category name is required' });
    }

    const category = await Category.create({ name });

    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /categories
exports.getCategories = async (req, res) => {
  try {
    const { q } = req.query; // ใช้สำหรับ search
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = q ? { name: { $regex: q, $options: 'i' } } : {};

    // ดึง categories
    const categories = await Category.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })
      .lean(); // แปลงเป็น plain object

    // นับจำนวนสินค้าของแต่ละ category
    const categoriesWithCount = await Promise.all(
      categories.map(async (cat) => {
        const count = await Product.countDocuments({ categoryId: cat._id });
        return { ...cat, productCount: count };
      })
    );

    const total = await Category.countDocuments(filter);

    res.json({
      data: categoriesWithCount, // ส่งตัวนี้
      pagination: { total, page, limit },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET /category/:id
exports.getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await Category.findById(id).lean();
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    // ดึงสินค้าที่มี categoryId เท่ากับ category._id
    const products = await Product.find({ categoryId: id }).lean();

    // ส่ง category พร้อมสินค้า
    res.json({ ...category, products });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /category/:id
exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Category name is required' });
    }

    const category = await Category.findByIdAndUpdate(
      id,
      { name },
      { new: true }
    );

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /category/:id
exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await Category.findByIdAndDelete(id);

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
