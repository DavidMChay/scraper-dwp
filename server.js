const express = require("express");
const scrapeRoute = require("./routes/scrape");

const app = express();
app.use(express.json());

app.use("/api", scrapeRoute);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});