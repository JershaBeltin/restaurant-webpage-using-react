const express = require("express");
const router = express.Router();
const Menu = require("../models/Menu");

// Get all menu items
router.get("/", async (req, res) => {
  const menu = await Menu.find();
  res.json(menu);
});

// Add menu item
router.post("/", async (req, res) => {
  const newItem = new Menu(req.body);
  const savedItem = await newItem.save();
  res.json(savedItem);
});

// Delete item
router.delete("/:id", async (req, res) => {
  await Menu.findByIdAndDelete(req.params.id);
  res.json({ message: "Item deleted" });
});

module.exports = router;