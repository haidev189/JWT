import db from "../models/index.js";
const getAllUsers = async () => {
  try {
    let users = await db.User.findAll({
      attributes: ["id", "email", "username", "phone", "sex"],
      include: { model: db.Group, attributes: ["description", "name"] },
      nest: true,
    });
    if (users) {
      let data = users || [];
      return {
        EM: "Get all users successfully",
        EC: 0,
        DT: data,
      };
    } else {
      return {
        EM: "No users found",
        EC: 1,
        DT: [],
      };
    }
  } catch (error) {
    console.log(">>> check error: ", error);
    return {
      EM: "Error from server",
      EC: 1,
      DT: [],
    };
  }
  return users;
};

const getUserWithPagination = async (page, limit) => {
  let offset = (page - 1) * limit;
  try {
    let { count, rows } = await db.User.findAndCountAll({
      attributes: ["id", "email", "username", "phone", "sex"],
      include: { model: db.Group, attributes: ["description", "name"] },
      nest: true,
      limit: limit,
      offset: offset,
    });
    let totalPages = Math.ceil(count / limit);
    let data ={
      totalRows: count,
      totalPages: totalPages,
      users: rows
    }
    return {
      EM: "Get users with pagination successfully",
      EC: 0,
      DT: data,
    };
  } catch (error) {
    console.log(">>> check error: ", error);
    return {
      EM: "Error from server",
      EC: 1,
      DT: [],
    };
  }
};

const getUserById = async (id) => {
  let user = null;
  try {
    user = await db.User.findByPk(id);
  } catch (error) {
    throw error;
  }
  return user;
};

const createNewUser = async (data) => {
  try {
    await db.User.create({
      email: data.email,
      password: data.password,
      name: data.name,
    });
  } catch (error) {
    throw error;
  }
};

const updateUser = async (id, data) => {
  try {
    await db.User.update(
      {
        email: data.email,
        password: data.password,
        name: data.name,
      },
      { where: { id: id } }
    );
  } catch (error) {
    throw error;
  }
};

const deleteUser = async (id) => {
  try {
    let result = await db.User.findOne({
      where: { id: id },
    });
    if(result){
      await result.destroy();
      return {
        EM: "User deleted successfully",
        EC: 0,
        DT: "",
      };  
    }else{
      return {
        EM: "User not found",
        EC: 2,
        DT: "",
      };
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

module.exports = {
  getAllUsers,
  getUserById,
  createNewUser,
  updateUser,
  deleteUser,
  getUserWithPagination,
};
