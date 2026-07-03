import express from "express";
import axios from "axios";

const app = express();
const port = 3000;

app.use(express.static("public"));

const categories = [
  "random",
  "catgirl",
  "foxgirl",
  "wolfgirl",
  "animal-ears",
  "tail",
  "tail-with-ribbon",
  "tail-from-under-skirt",
  "cute",
  "cuteness-is-justice",
  "blue-archive",
  "girl",
  "young-girl",
  "maid",
  "maid-uniform",
  "vtuber",
  "w-sitting",
  "lying-down",
  "hands-forming-a-heart",
  "wink",
  "valentine",
  "headphones",
  "thigh-high-socks",
  "knee-high-socks",
  "white-tights",
  "black-tights",
  "heterochromia",
  "uniform",
  "sailor-uniform",
  "hoodie",
  "ribbon",
  "white-hair",
  "blue-hair",
  "long-hair",
  "blonde",
  "blue-eyes",
  "purple-eyes",
];

app.get("/about", (req, res) => {
  res.render("about.ejs");
});

app.get("/:category", async (req, res) => {
  const category = req.params.category;

  try {
    const result = await axios.get(
      `https://api.nekosia.cat/api/v1/images/${category}`,
    );

    res.render("index.ejs", {
      picture: result.data.image.original.url,
      category,
      categories,
    });
  } catch (err) {
    res.status(404).send("Category not found");
  }
});

app.get("/", (req, res) => {
  res.render("index.ejs", {
    categories,
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
