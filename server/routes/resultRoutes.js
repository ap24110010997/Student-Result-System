const router = require("express").Router();
const mongoose = require("mongoose");
const Result = require("../models/Result");
const { demoResults } = require("../demoData");

const isDatabaseConnected = () => mongoose.connection.readyState === 1;

//  ADD RESULT
router.post("/add", async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      error: "Adding results requires MongoDB. Demo mode is read-only."
    });
  }

  try {
    const result = new Result(req.body);
    await result.save();
    res.status(201).json(result);
  } catch (err) {
    console.log("ADD ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

//  GET ALL RESULTS
router.get("/", async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.json(demoResults);
  }

  try {
    const data = await Result.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  GET BY ROLL
router.get("/:roll", async (req, res) => {
  if (!isDatabaseConnected()) {
    const demoResult = demoResults.find(
      (result) => result.rollNumber === req.params.roll
    );

    if (!demoResult) {
      return res.status(404).json({ msg: "Result not found" });
    }

    return res.json(demoResult);
  }

  try {
    const data = await Result.findOne({ rollNumber: req.params.roll });

    if (!data) {
      return res.status(404).json({ msg: "Result not found" });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  UPDATE (FINAL FIX)
router.put("/:id", async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      error: "Updating results requires MongoDB. Demo mode is read-only."
    });
  }

  try {
    console.log("UPDATE REQUEST:", req.body);

    const existing = await Result.findById(req.params.id);

    if (!existing) {
      return res.status(404).json({ msg: "Result not found" });
    }

    //  Merge old + new (VERY IMPORTANT)
    const updatedData = {
      name: req.body.name ?? existing.name,
      semester: req.body.semester ?? existing.semester,
      gpa: req.body.gpa ?? existing.gpa,
      subjects: existing.subjects,
      rollNumber: existing.rollNumber
    };

    const updated = await Result.findByIdAndUpdate(
      req.params.id,
      updatedData,
      {
        new: true,
        runValidators: true
      }
    );

    res.json(updated);

  } catch (err) {
    console.log("UPDATE ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
});

//  DELETE
router.delete("/:id", async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      error: "Deleting results requires MongoDB. Demo mode is read-only."
    });
  }

  try {
    await Result.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
