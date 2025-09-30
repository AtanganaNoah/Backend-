import express from "express";
import cors from "cors";
import dotenv from "dotenv-flow";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import { dbconfig } from "./config/db.config.js";
import userRoutes from "./routes/users.routes.js";

process.env.NODE_ENV = "local";
dotenv.config();

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));

app.use(bodyParser.json()); 


const url = `mongodb://${dbconfig.dbhost}:${dbconfig.dbport}/${dbconfig.dbname}`;
mongoose
  .connect(url, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ DB connectée avec succès"))
  .catch((err) => console.log(err));


app.get("/", (req, res) => {
  res.send("Hello World API ");
});


app.use("/api/users", userRoutes);

app.listen(process.env.PORT, () => {
  console.log("Serveur lancé sur le port " + process.env.PORT);
});
