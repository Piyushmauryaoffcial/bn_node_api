
const router = require("express").Router();
const c = require("../controllers/nameController");

router.get("/", c.getNames);                 // filters (Phase 1 + 2)
router.get("/top", c.getTopNames);            // Top 10 / 20
router.get("/random", c.getRandomName);       // Random
router.get("/:id", c.getNameById);            // Detail
router.post("/", c.createName);               // Create (admin)

module.exports = router;
