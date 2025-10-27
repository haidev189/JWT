import db from "../models/index.js";
const bcrypt = require("bcrypt");
const saltRounds = 10;
import { Op } from "sequelize";
import { getGroupWithRoles } from "./JWTService.js";
import { createJWT } from "../middleware/JWTAction.js";

const hashPassword = (password) => {
  return new Promise((resolve, reject) => {
    bcrypt.genSalt(saltRounds, function (err, salt) {
      if (err) {
        return reject(err);
      }
      bcrypt.hash(password, salt, function (err, hash) {
        if (err) {
          return reject(err);
        }
        resolve(hash);
      });
    });
  });
};

const checkEmailExists = async (email) => {
  let user = await db.User.findOne({
    where: { email: email },
  });
  return user ? true : false;
};
const checkPhoneExists = async (phone) => {
  let user = await db.User.findOne({
    where: { phone: phone },
  });
  return user ? true : false;
};
const registerNewUser = async (rawUserData) => {
  try {
    let isEmailExists = await checkEmailExists(rawUserData.email);
    if (isEmailExists)
      return {
        EM: "Email already exists",
        EC: 1,
      };
    let isPhoneExists = await checkPhoneExists(rawUserData.phone);
    if (isPhoneExists)
      return {
        EM: "Phone already exists",
        EC: 1,
      };
    let hashPass = await hashPassword(rawUserData.password);
    await db.User.create({
      email: rawUserData.email,
      password: hashPass,
      username: rawUserData.username,
      phone: rawUserData.phone,
      groupId: 4,
    });
    return {
      EM: "Create user success",
      EC: 0,
    };
  } catch (error) {
    console.error("Error registering new user:", error);
    return {
      EM: "Error registering new user",
      EC: 1,
    };
  }
};

const loginUser = async (email, password) => {
  try {
    let user = await db.User.findOne({
      where: { email: email },
    });
    if (!user) {
      return {
        EM: "User not found",
        EC: 1,
        DT: "",
      };
    }
    let isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return {
        EM: "Invalid password",
        EC: 1,
        DT: "",
      };
    }
    let { password: pwd, ...userData } = user.get({ plain: true }); // Exclude password from returned data
    return {
      EM: "Login successful",
      EC: 0,
      DT: userData,
    };
  } catch (error) {
    console.error("Login user error:", error);
    return {
      EM: "Error during login",
      EC: 1,
      DT: "",
    };
  }
};

const checkPassword = (inputPassword, hashPassword) => {
  return bcrypt.compareSync(inputPassword, hashPassword);
};

const handleUserLogin = async (rawData) => {
  console.log("rawData: ", rawData);

  try {
    let user = await db.User.findOne({
      where: {
        [Op.or]: [{ email: rawData.valueLogin }, { phone: rawData.valueLogin }],
      },
    });

    console.log(">>> user: ", user);

    if (user) {
      let isCorrectPassword = checkPassword(rawData.password, user.password);
      console.log(">>> isCorrectPassword: ", isCorrectPassword);
      if (isCorrectPassword) {
        let groupWithRoles = await getGroupWithRoles(user);
        let payload = { email: user.email, groupWithRoles, username: user.username, expiresIn: process.env.JWT_EXPIRES_IN };
        let token = await createJWT(payload);
        return {
          EM: "Login successful",
          EC: 0,
          DT: {
            access_token: token,
            groupWithRoles,
          },
        };
      }
    }
    return {
      EM: "Your email/phone number or password is incorrect",
      EC: 1,
      DT: "",
    };
  } catch (error) {
    console.error("Login user error:", error);
    return {
      EM: "Error during login",
      EC: 1,
      DT: "",
    };
  }
};

module.exports = {
  registerNewUser,
  loginUser,
  checkPassword,
  handleUserLogin,
};
