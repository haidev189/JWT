import db from "../models/index.js";
const getGroupWithRoles = async (user) => {
  let roles = await db.Group.findOne({
    where: { id: user.groupId },
    include: [
      {
        model: db.Role,
        attribute: ["id", "url", "description"],
        through: { attributes: [] },
      },
    ],
  });

  console.log(">>> check roles: ", roles);
  return roles || [];
};

module.exports = {
  getGroupWithRoles,
};
