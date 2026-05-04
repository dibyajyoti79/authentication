import config from "../config/config.js";
import userModel from "../models/user.model.js";
import crypto from "crypto";
import jwt from "jsonwebtoken";

export async function signup(req, res) {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({
      message: "Invalid Request Body",
    });
  }
  const isUserExist = await userModel.findOne({
    $or: [{ username }, { email }],
  });
  if (isUserExist) {
    return res.status(409).json({
      message: "Username or email already exist",
    });
  }
  const hashedPassword = crypto
    .createHash("sha256")
    .update(password)
    .digest("hex");

  const user = await userModel.create({
    username,
    email,
    password,
  });

  const token = jwt.sign(
    {
      id: user._id,
    },
    config.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );

  res.status(201).json({
    message: "User Registerd Successfully",
    user: {
      username: user.username,
      email: user.email,
      token: token,
    },
  });
}
