const mongoose = require("mongoose");

const NameSchema = new mongoose.Schema(
  {
    name: String,
    meaning: String,
    gender: { type: String, enum: ["boy", "girl", "unisex"] },
    letter: String,
    category: { type: String }, // modern, traditional
    year: Number,
    rashi: String,
    birthMonth: String,
    popularity: { type: Number, default: 0 },
    isPremium: { type: Boolean, default: false },
    premiumTag: {
      type: String,
      enum: [
        "numerology",
        "nakshatra",
        "astrology",
        "editor_choice",
        "vip_list",
      ],
      required: function () {
        return this.isPremium === true;
      },
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Name", NameSchema);
