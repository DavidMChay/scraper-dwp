const puppeteer = require("puppeteer");
const normalize = require("../utils/normalize");

module.exports = async function amazon(url) {

  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto(url, { waitUntil: "networkidle2" });

  const data = await page.evaluate(() => {

    const getText = (selector) =>
      document.querySelector(selector)?.innerText.trim() || null;

    const getAttr = (selector, attr) =>
      document.querySelector(selector)?.getAttribute(attr) || null;

    return {
      store: "amazon",
      name: getText("#productTitle"),
      price: getText(".a-price .a-offscreen"),
      image: getAttr("#landingImage", "src"),
      description: getText("#feature-bullets"),
      rating: getText("#acrPopover"),
      availability: getText("#availability")
    };
  });

  await browser.close();

  return normalize(data, url);
};