
const Name = require("../models/Name");

exports.getNames = async (req, res) => {
  const filter = {};
  const { gender, letter, category, year, rashi, birthMonth, q } = req.query;

  if (gender) filter.gender = gender;
  if (letter) filter.letter = letter.toUpperCase();
  if (category) filter.category = category;
  if (year) filter.year = Number(year);
  if (rashi) filter.rashi = rashi;
  if (birthMonth) filter.birthMonth = birthMonth;
  if (q) filter.name = { $regex: q, $options: "i" };

  const names = await Name.find(filter).sort({ popularity: -1 });
  res.json(names);
};

exports.getTopNames = async (req, res) => {
  const limit = Number(req.query.limit) || 10;
  const names = await Name.find().sort({ popularity: -1 }).limit(limit);
  res.json(names);
};

exports.getRandomName = async (req, res) => {
  const count = await Name.countDocuments();
  const rand = Math.floor(Math.random() * count);
  const name = await Name.findOne().skip(rand);
  res.json(name);
};

exports.getNameById = async (req, res) => {
  const name = await Name.findById(req.params.id);
  if (!name) return res.status(404).json({ message: "Not found" });
  res.json(name);
};

exports.createName = async (req, res) => {
  const name = await Name.create(req.body);
  res.status(201).json(name);
};
