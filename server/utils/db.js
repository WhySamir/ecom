const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "../../db.json");

if (!fs.existsSync(dbPath)) {
  const initialData = {
    products: [],
    cart: [],
    wishlist: [],
  };
  fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
}

const readDB = () => {
  const data = fs.readFileSync(dbPath, "utf8");
  return JSON.parse(data);
};

const writeDB = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

module.exports = {
  readDB,
  writeDB,
};
