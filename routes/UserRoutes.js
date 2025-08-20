const express=require("express");
const User =require("../models/User.js");

const router = express.Router();

// this is for adding user 
router.post("/", async (req, res) => {
  try {
    const { name, team } = req.body;
    const user = new User({ name, team });
    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// this one os for getall user 
router.get("/", async (req, res) => {
  try {
    const users = await User.find().sort({ points: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// this one is adding the point which i send from frontend
router.put("/:id", async (req, res) => {
  try {
    const { points } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) return res.status(404).json({ error: "User not found" });

    user.points = (user.points || 0) + points;
    await user.save();

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
