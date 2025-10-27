import userService from "../service/userService.js";

const handleHelloWorld = (req, res) => {
  const name = "Hai Leo";
  return res.render("home.ejs", { name });
};

const handleUserPage = async (req, res) => {
  let users = await userService.getUserList();
  return res.render("user.ejs", { users });
};

const handleUpdateUserPage = async (req, res) => {
  const { id } = req.params;
  let user = await userService.getUser(id);

  return res.render("update_user.ejs", { user: user });
};

const handleCreateNewUser = async (req, res) => {
  const { email, password, userName } = req.body;
  await userService.createNewUser(email, password, userName);
  return res.redirect("/user");
};

const handleDeleteUser = async (req, res) => {
  const { id } = req.params;
  await userService.deleteUser(id);
  return res.redirect("/user");
};

const handleEditUser = async (req, res) => {
  const { id } = req.params;
  const { email, password, userName } = req.body;
  await userService.editUser(email, password, userName, id);
  return res.redirect("/user");
};

module.exports = {
  handleHelloWorld,
  handleUserPage,
  handleCreateNewUser,
  handleDeleteUser,
  handleEditUser,
  handleUpdateUserPage,
};
