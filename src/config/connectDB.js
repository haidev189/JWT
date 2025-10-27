import { Sequelize } from "sequelize";
import bluebird from "bluebird";
const sequelize = new Sequelize("jwt", "root", null, {
  host: "localhost",
  dialect: "mysql",
  port: 3307, // default MySQL port
  Promise: bluebird, // Use bluebird for promise support
});

const connection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

export default connection;
