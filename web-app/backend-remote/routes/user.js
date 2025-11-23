const User = require("../models/User");
const {
  verifyToken,
  verifyTokenAndAuth,
  verifyTokenAndAdmin,
} = require("./verify");

const router = require("express").Router();

const ObjectId = require("mongodb").ObjectId;

//Updating the User
router.put("/:id", verifyTokenAndAuth, async (req, res) => {
  if (req.body.password) {
    req.body.password = CryptoJS.AES.encrypt(
      req.body.password,
      process.env.PASS_SEC
    ).toString();
  }

  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        $set: req.body,
      },
      { new: true }
    );
    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(500).json("Error has occured");
  }
});

//Deleting a user
router.delete("/:id", verifyTokenAndAuth, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json(`${req.params.name} has been removed from the system`);
  } catch (err) {
    res.status(500).json("Error has occurred");
  }
});

//Getting a specific user
router.get("/find/:id", verifyTokenAndAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    const { password, ...others } = user._doc;
    res.status(200).json(others);
  } catch (err) {
    res.status(500).json("Error has occurred");
  }
});

//Getting all the users with a limit can filter by new
router.get("/", verifyTokenAndAdmin, async (req, res) => {
  const queryNew = req.query.new;
  const queryAmount = req.query.amount;
  const queryNext = req.query.next;
  const queryNumber = req.query.number ? req.query.number : 20;

  const filterQuery = {};
  if (queryNext) {
    try {
      filterQuery._id = { $lt: ObjectId(req.query.next) };
    } catch (err) {
      res.status(500).json("Misformatted object id");
    }
  }

  try {
    let users;
    if (queryNew) {
      users = await User.find().sort({ _id: -1 });
    } else if (queryAmount) {
      users = await User.find().sort({ _id: -1 }).limit(queryAmount);
    } else {
      users = await User.find(filterQuery).sort({ _id: -1 }).limit(queryNumber);
    }

    //finally send back cursor if not empty array
    if (users.length > 0) {
      const next = users[users.length - 1]._id;
      res.status(200).json({ users, next });
    } else {
      const next = null;
      res.status(200).json({ users, next });
    }
  } catch (err) {
    res.status(500).json("Error has occurred");
  }
});

module.exports = router;
