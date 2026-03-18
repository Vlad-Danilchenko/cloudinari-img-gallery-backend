require("dotenv").config();
const mongoose = require("mongoose");
const app = require("./app");

const { MONGO_URI, PORT = 3002 } = process.env;

if (!MONGO_URI) {
  throw new Error("DB_HOST is not defined");
}
// console.log(PORT);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log(`MongoDB connected ${MONGO_URI}`);
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to MongoDB:", error.message);
    process.exit(1);
  });
