
const mongoose = require("mongoose");
const Name = require("../models/Name");

mongoose.connect("mongodb://localhost:27017/baby_names");

const data = [
  {
    name: "Aarav",
    meaning: "Peaceful",
    gender: "boy",
    letter: "A",
    category: "modern",
    year: 2026,
    rashi: "mesh",
    birthMonth: "march",
    popularity: 95
  },
  {
    name: "Vihaan",
    meaning: "Dawn",
    gender: "boy",
    letter: "V",
    category: "modern",
    year: 2026,
    rashi: "vrishabh",
    birthMonth: "may",
    popularity: 90
  }
];

(async () => {
  await Name.deleteMany();
  await Name.insertMany(data);
  console.log("Seeded");
  process.exit();
})();
