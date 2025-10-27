import userApiService from "../service/userApiService.js";

const readFunc = async (req, res) => {
  try {
    if (req.query.page && req.query.limit) {
      let page = req.query.page;
      let limit = req.query.limit;
      const data = await userApiService.getUserWithPagination(page, limit);
      return res.status(200).json({
        EM: data.EM,
        EC: data.EC,
        DT: data.DT,
      });
    }
    const data = await userApiService.getAllUsers();
    return res.status(200).json({
      EM: data.EM,
      EC: data.EC,
      DT: data.DT,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ EM: "Error retrieving users", EC: -1, DT: "" });
  }
};

const createFunc = async (req, res) => {
  try {
    await userApiService.createNewUser(req.body);
    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const editFunc = async (req, res) => {
  try {
    await userApiService.updateUser(req.params.id, req.body);
    res.json({ message: "User updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteFunc = async (req, res) => {
  try {
    let data = await userApiService.deleteUser(req.body.userId);
    return res.status(200).json({
      EM: data.EM,
      EC: data.EC,
      DT: data.DT,
    });
  } catch (error) {
    console.error("Delete user error:", error);
    return res.status(500).json({ EM: "Error deleting user", EC: -1, DT: "" });
  }
};

const getUserAccount = async (req, res) => {
  try {
    return res.status(200).json({
      EM: 'Ok',
      EC: 0,
      DT: {
        access_token: req.token,
        groupWithRoles: req.user.groupWithRoles,
        email:req.user.email,
        username:req.user.username,
      },
    });
  }
  catch (error) {
    console.error("Get user account error:", error);
    return res.status(500).json({ EM: "Error retrieving user account", EC: -1, DT: "" });
  }
};

module.exports = {
  readFunc,
  createFunc,
  editFunc,
  getUserAccount,
  deleteFunc,
};
