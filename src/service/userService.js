const bcrypt = require("bcrypt");
const saltRounds = 10;
import db from "../models";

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

const createNewUser = async (email, password, userName) => {
  let hashPass = await hashPassword(password);
  try {
    await db.User.create({
      email: email,
      password: hashPass,
      username: userName,
    });
  } catch (error) {
    console.error("Error creating new user:", error);
  }
};

const getUserList = async () => {
  let users = [];

  try {
    users = db.User.findAll();
  } catch (error) {
    console.error("Error fetching user list:", error);
  }
  return users;
};

const getUser = async (userId) => {
  let user;
  console.log(`Fetching user with ID: ${userId}`);

  try {
    user = await db.User.findOne({
      where: { id: userId },
    });
  } catch (error) {
    console.error("Error fetching user list:", error);
  }
  return user.get({ plain: true }) || [];
};

const deleteUser = async (id) => {
  try {
    await db.User.destroy({
      where: { id: id },
    });
    let user = await db.User.findOne(
      {
        where: { id: id },
      }
    );
    if(user){
      await user.destroy();
      return {
        EM: "User deleted successfully",
        EC: 0,
        DT: "",
      }
    }else{
      return {
        EM: "User not found",
        EC: 1,
        DT: "",
      }
    }

  } catch (error) {
    console.error("Delete user error:", error);
    return {
      EM: "Error deleting user",
      EC: 2,
      DT: "",
    };
  }
};

const editUser = async (email, password, userName, id) => {
  let hashPass = await hashPassword(password);
  try {
    await db.User.update(
      {
        email: email,
        password: hashPass,
        username: userName,
      },
      {
        where: { id: id },
      }
    );
    console.error("Edit user successfuly:", error);
  } catch (error) {
    console.error("Edit user error:", error);
  }
};

const loginUser = async (email, password) => {
  try {
    let user = await db.User.findOne({
      where: { email: email },
    });
    if (user) {
      let match = await bcrypt.compare(password, user.password);
      if (match) {
        return user;
      } else {
        return null;
      }
    } else {
      return null;
    }
  } catch (error) {
    console.error("Login user error:", error);
    return null;
  }
};


module.exports = {
  createNewUser,
  getUserList,
  deleteUser,
  loginUser,
  editUser,
  getUser,
};
