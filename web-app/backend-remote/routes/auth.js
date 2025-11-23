const router = require("express").Router();
const User = require("../models/User");
const Crypto = require("crypto-js");
const jwt = require("jsonwebtoken");

//registration endpoint
router.post("/register", async (req, res) => {
  const newUser = new User({
    username: req.body.username,
    email: req.body.email,
    password: Crypto.AES.encrypt(
      req.body.password,
      process.env.SECRET
    ).toString(),
  });
  try {
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(404).json(err);
  }
});

//login endpoint
router.post("/login", async (req, res) => {
  try {
    //find username
    const user = await User.findOne({ username: req.body.username });
    if (!user) {
      return res.status(401).json("Incorrect Credentials");
    }

    //verify correct pass
    const hashPass = Crypto.AES.decrypt(user.password, process.env.SECRET);
    const truePass = hashPass.toString(Crypto.enc.Utf8);
    const inputPass = req.body.password;

    if (truePass !== inputPass) {
      return res.status(401).json("Incorrect Credentials");
    }

    //creating jwt
    const token = jwt.sign(
      {
        id: user._id,
        isAdmin: user.isAdmin,
      },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    //send back all info but password
    const { password, ...others } = user._doc;
    res.status(200).json({ ...others, token });
  } catch (err) {
    res.status(500).json("Unexpected Error");
  }
});

module.exports = router;
