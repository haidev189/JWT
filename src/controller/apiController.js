import { registerNewUser } from "../service/loginRegisterService.js";
import loginRegisterService from "../service/loginRegisterService.js";
const testApi = (req, res) => {
  return res.status(200).json({
    message: "API is working",
    data: "test data",
  });
};

const handleRegister = async (req, res) => {
  try {
    if (
      !req.body.email ||
      !req.body.password ||
      !req.body.username ||
      !req.body.phone
    ) {
      return res.status(200).json({
        EM: "Missing required parameters",
        EC: 1,
        DT: "",
      });
    }

    if (req.body.password && req.body.password.length < 6) {
      return res.status(200).json({
        EM: "Password must be at least 6 characters",
        EC: 1,
        DT: "",
      });
    }

    let data = await registerNewUser(req.body);

    return res.status(200).json({
      EM: data.EM,
      EC: data.EC,
      DT: data.DT,
    });
  } catch (error) {
    return res.status(500).json({
      message: "API is not working",
      error: error.message,
    });
  }
};

const handleLogin = async (req, res) => {
  try {
    let data = await loginRegisterService.handleUserLogin(req.body);

    res.cookie("jwt", data.DT.access_token, {
      httpOnly: true,
      secure: false,
      maxAge: 60 * 60 * 1000,
    });
    // if (!req.body.email || !req.body.password) {
    //   return res.status(200).json({
    //     EM: "Missing required parameters",
    //     EC: 1,
    //     DT: "",
    //   });
    // }

    // let data = await loginUser(req.body.email, req.body.password);

    return res.status(200).json({
      EM: data.EM,
      EC: data.EC,
      DT: data.DT,
    });
  } catch (error) {
    return res.status(500).json({
      message: "API is not working",
      error: error.message,
    });
  }
};

const handleLogout = (req, res) => {
  res.clearCookie("jwt");
  return res.status(200).json({
    EM: "Logout successful",
    EC: 0,
    DT: "",
  });
};

module.exports = {
  testApi,
  handleRegister,
  handleLogin,
  handleLogout,
};
