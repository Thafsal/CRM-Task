
const Case = require("../models/Case");

exports.createCase = async (req, res) => {
  const newCase = new Case(req.body);
  await newCase.save();
  res.status(201).json(newCase);
};

exports.updateCase = async (req, res) => {
  res.json(await Case.findByIdAndUpdate(req.params.id, req.body, { new: true }));
};
