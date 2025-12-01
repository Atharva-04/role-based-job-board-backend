const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    { id: 1, title: "Backend Developer", company: "Google" },
    { id: 2, title: "DevOps Intern", company: "Infosys" }
  ]);
});

router.post("/", (req, res) => {
  res.json({
    message: "Job posted successfully",
    job: req.body
  });
});

module.exports = router;
