import express from "express";
import configViewEngine from "./config/viewEngine.js";
import initWebRoutes from "./routes/web.js";
import initApiRoutes from "./routes/api.js";
import bodyParser from "body-parser";
import connection from "./config/connectDB.js";
import configCors from "./config/cors.js";
import { createJWT } from "./middleware/JWTAction.js";
import cookiesParser from "cookie-parser";
import cors from "cors";
const app = express();
app.use(express.static("src/public"));
const PORT = process.env.PORT || 8080;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookiesParser());
connection();

configViewEngine(app);
configCors(app);
initWebRoutes(app);
initApiRoutes(app);
app.use(cors({
  origin: 'http://localhost:3000', // or whatever your frontend URL is
  credentials: true
}));
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
