import express from "express";
import apiController from "../controller/apiController.js";
import userController from "../controller/userController.js";
const router = express.Router();

const checkUserLogin = (req, res, next) => {
  const nonSecurePaths = ["/", "/register", "/login"];
  if (nonSecurePaths.includes(req.path)) return next();

  next();
}

const checkUserPermission = (req, res, next) => {
  const userPermissions = req.user.permissions || [];
  if (userPermissions.includes("admin")) return next();

  return res.status(403).json({ message: "Forbidden" });
};

const initApiRoutes = (app) => {
  router.all("/*", checkUserLogin, checkUserPermission);
  router.get("/test-api", apiController.testApi);
  router.post("/register", apiController.handleRegister);
  router.post("/login", apiController.handleLogin);
  router.get("/account", userController.getUserAccount);
  router.post("/logout", apiController.handleLogout);
  router.get("/users", userController.readFunc);
  router.post("/users/create", userController.createFunc);
  router.put("/users/edit", userController.editFunc);
  router.delete("/users/delete", userController.deleteFunc);
  return app.use("/api/v1/", router);
};

export default initApiRoutes;
