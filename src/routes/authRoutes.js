const express = require("express");
const router = express.Router();

router.post("/register", (req, res) => {
  res.json({
    message: "User registered successfully",
    data: req.body
  });
});

router.post("/login", (req, res) => {
  res.json({
    token: "FAKE.JWT.TOKEN",
    role: req.body.role || "candidate"
  });
});

module.exports = router;
