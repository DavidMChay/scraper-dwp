const express = require("express");
const router = express.Router();

const amazon = require("../services/amazon");
const mercadolibre = require("../services/mercadolibre");
const ebay = require("../services/ebay");

router.get("/scrape", async (req, res) => {
  try {
    const { url } = req.query;

    if (!url) {
      return res.status(400).json({ error: "URL requerida" });
    }

    if (url.includes("amazon")) {
      return res.json(await amazon(url));
    }

    if (url.includes("mercadolibre")) {
      return res.json(await mercadolibre(url));
    }

    if (url.includes("ebay")) {
      return res.json(await ebay(url));
    }

    return res.status(400).json({ error: "Sitio no soportado" });

  } catch (error) {
    res.status(500).json({
      error: "Error al hacer scraping",
      detail: error.message
    });
  }
});

module.exports = router;