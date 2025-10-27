require("dotenv").config();
import jwt from "jsonwebtoken";
const KEY = process.env.JWT_SECRET || "haileo189";
const createJWT = (payload) => {
  let token = null;
  try {
    token = jwt.sign(payload, KEY, { expiresIn: "1d" });
  } catch (error) {
    console.log(">>> error: ", error);
  }
  return token;
};

const verifyJWT = (token) => {
  let data = null;
  try {
    let decoded = jwt.verify(token, KEY);
    data = decoded;
  } catch (error) {
    console.log(">>> error verifyJWT: ", error);
  }
  return data;
};

const extractToken = (req) => {
  if(req.headers && req.headers.authorization.split(" ")[0] === "Bearer"){
    return req.headers.authorization.split(" ")[1];
  }else if(req.query && req.query.token){
    return req.query.token;
  } 
  return null;
}

const checkUserJWT = (req, res, next) => {
  let cookies = req.cookies;
  const tokenFromHeader = extractToken(req);

  if ((cookies && cookies.jwt) || tokenFromHeader) {
    let token = cookies.jwt || tokenFromHeader;
    let decoded = verifyJWT(token);
    if (decoded) {
      req.user = decoded;
      req.token = token;
      next();
    } else {
      return res.status(401).json({
        EM: "Invalid token",
        EC: -1,
        DT: "",
      });
    }
  } 
  else {
    return res.status(401).json({
      EM: "You are not authenticated",
      EC: -1,
      DT: "",
    });
  }
};

const checkUserPermission = (req, res, next) => {
  if(nonSecurePaths.includes(req.path) || req.path === '/account'){ 
    return next();
  } 
  if (req.user) {
    let email = req.user.email;
    let role = req.user.groupWithRoles.Roles;
    let currentUrl = req.path;
    if (!role || role.length === 0) {
      return res.status(403).json({
        EM: "You are not authorized",
        EC: -1,
        DT: "",
      });
    }
    let canAccess = role.some((item) => item.url === currentUrl);
    if (canAccess) {
      next();
    } else {
      return res.status(403).json({
        EM: "You are not authorized",
        EC: -1,
        DT: "",
      });
    }
  } else {
    return res.status(401).json({
      EM: "You are not authorized",
      EC: -1,
      DT: "",
    });
  }
};

module.exports = {
  createJWT,
  verifyJWT,
  checkUserJWT,
  checkUserPermission,
};
