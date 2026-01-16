import express from "express";
import fs from "fs";

const app = express();

app.post(
  "/upload",
  express.raw({ type: "image/jpeg", limit: "10mb" }),
  (req, res) => {
    fs.writeFileSync("image.jpg", req.body);
    res.send("Image received");
  }
);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});