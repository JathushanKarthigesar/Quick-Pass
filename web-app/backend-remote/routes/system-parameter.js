const SystemParameter = require("../models/SystemParameter");
const {
  verifyToken,
  verifyTokenAndAuth,
  verifyTokenAndAdmin,
} = require("./verify");

const router = require("express").Router();

const ObjectId = require("mongodb").ObjectId;

/*
 * Get Requests
 */
//Getting all the parameters with no limit can filter by new
router.get("/", verifyTokenAndAdmin, async (req, res) => {
  const queryNext = req.query.next;
  const queryNumber = req.query.number ? req.query.number : 20;
  const querySort = req.query.sort;

  const filterQuery = {};
  if (queryNext) {
    if (querySort) {
      try {
        filterQuery._id = { $gt: ObjectId(req.query.next) };
      } catch (err) {
        res.status(500).json("Misformatted object id");
      }
    } else {
      try {
        filterQuery._id = { $lt: ObjectId(req.query.next) };
      } catch (err) {
        res.status(500).json("Misformatted object id");
      }
    }
  }

  try {
    let systemparameter;
    if (querySort) {
      systemparameter = await SystemParameter.find(filterQuery)
        .sort({ _id: 1 })
        .limit(queryNumber);
    } else {
      systemparameter = await SystemParameter.find(filterQuery)
        .sort({ _id: -1 })
        .limit(queryNumber);
    }

    //finally send back cursor if not empty array
    if (systemparameter.length > 0) {
      const next = systemparameter[systemparameter.length - 1]._id;
      res.status(200).json({ systemparameter, next });
    } else {
      const next = null;
      res.status(200).json({ systemparameter, next });
    }
  } catch (err) {
    res.status(500).json("Error has occurred");
  }
});

/*
 * Post Requests
 */

// edit/create existing system-parameter
router.post("/", verifyTokenAndAdmin, async (req, res) => {
  const newParameter = new SystemParameter(req.body);

  try {
    //if we want to return the report at a later time...
    const savedParameter = await newParameter.save();
    res.status(200).json("Saved the parameter data");
  } catch (err) {
    res.status(500).json("error occured when saving parameter");
  }
});

/*
 * Put/Update Requests
 */
router.put("/:id", verifyTokenAndAdmin, async (req, res) => {
  try {
    const updatedParameter = await SystemParameter.findByIdAndUpdate(
      req.params.id,
      {
        $set: req.body,
      },
      { new: true }
    );
    res.status(200).json(updatedParameter);
  } catch (err) {
    res.status(500).json("Error has occured");
  }
});

/*
 * Delete Requests
 */
//Deleting a user
router.delete("/:id", verifyTokenAndAuth, async (req, res) => {
  try {
    await SystemParameter.findByIdAndDelete(req.params.id);
    res
      .status(200)
      .json(`${req.params.parameterName} has been removed from the system`);
  } catch (err) {
    res.status(500).json("Error has occurred");
  }
});

module.exports = router;
