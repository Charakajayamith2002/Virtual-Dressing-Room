import Admin from "../models/admin.model.js";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// admin login function
export const adminLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      throw new Error("required fields are empty");
    }

    if (!validator.isEmail(email)) {
      throw new Error("invalid email");
    }

    const user = await Admin.findOne({ email });

    if (!user) {
      throw new Error("user credentials are wrong");
    }

    if (!bcrypt.compareSync(password, user.password)) {
      throw new Error("user credentials are wrong");
    }

    const accessToken = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "3d",
    });

    const { name, _id } = user;

    res.status(200).json({ email, name, accessToken, _id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// admin register function
export const adminRegister = async (req, res) => {
  const { fullName, email, password } = req.body;

  try {
    if (!fullName || !email || !password) {
      throw new Error("fill all required fields");
    }

    if (!validator.isEmail(email)) {
      throw new Error("invalid email address");
    }

    if (password.length < 8) {
      throw new Error("Password length should be at least 8 characters");
    }

    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
      throw new Error("Admin already registered");
    }

    const salt = await bcrypt.genSalt(parseInt(process.env.SALT_ROUND));
    const hashedPassword = await bcrypt.hash(password, salt);

    const newAdmin = await Admin.create({
      fullName,
      email,
      password: hashedPassword,
    });

    const accessToken = jwt.sign(
      { _id: newAdmin._id },
      process.env.JWT_SECRET,
      {
        expiresIn: "3d",
      }
    );

    res.status(201).json({ email, fullName, accessToken, _id: newAdmin._id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
