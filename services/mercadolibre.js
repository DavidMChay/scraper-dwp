const puppeteer = require("puppeteer");
const normalize = require("../utils/normalize");

module.exports = async function mercadolibre(url) {

  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto(url, { waitUntil: "networkidle2" });

  const data = await page.evaluate(() => {

    const getText = (selector) =>
      document.querySelector(selector)?.innerText.trim() || null;

    const getAttr = (selector, attr) =>
      document.querySelector(selector)?.getAttribute(attr) || null;

    return {
      store: "mercadolibre",
      name: getText(".ui-pdp-title"),
      price: getText(".andes-money-amount__fraction"),
      image: getAttr(".ui-pdp-gallery__figure img", "src"),
      description: getText(".ui-pdp-description__content"),
      rating: getText(".ui-pdp-review__rating")
    };
  });

  await browser.close();

  return normalize(data, url);
};