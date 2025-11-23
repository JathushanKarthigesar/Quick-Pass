const Statistic = require("../models/Statistic");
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

//Getting a specific statisic by id
router.get("/find/:id", verifyTokenAndAdmin, async (req, res) => {
  try {
    const statistic = await Statistic.findById(req.params.id);
    res.status(200).json(statistic);
  } catch (err) {
    res.status(500).json("Error has occurred");
  }
});

router.get("/find/:filter", verifyTokenAndAdmin, async (req, res) => {
  try {
    if (req.params.filter === "type") {
      report = await Statistic.findByStatisticType(req.params.filter);
    } else if (req.params.filter == "value") {
      report = await Statistic.findByValue(req.params.filter);
    } else {
      return res.status(400).json("Unknown filter");
    }
    return res.status(200).json(report);
  } catch (err) {
    res.status(500).json("Error has occurred");
  }
});

//Getting all the parameters with limit can filter by new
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
    let statistics;
    if (querySort) {
      statistics = await Statistic.find(filterQuery)
        .sort({ _id: 1 })
        .limit(queryNumber);
    } else {
      statistics = await Statistic.find(filterQuery)
        .sort({ _id: -1 })
        .limit(queryNumber);
    }

    //finally send back cursor if not empty array
    if (statistics.length > 0) {
      const next = statistics[statistics.length - 1]._id;
      res.status(200).json({ statistics, next });
    } else {
      const next = null;
      res.status(200).json({ statistics, next });
    }
  } catch (err) {
    res.status(500).json("Error has occurred");
  }
});

/*
 * Post Requests
 */
//creating a new statistic data
router.post("/", verifyTokenAndAdmin, async (req, res) => {
  const newStatisitic = new Statistic(req.body);

  try {
    //if we want to return the report at a later time...
    const savedReport = await newStatisitic.save();
    res.status(200).json("Saved the report data");
  } catch (err) {
    res.status(500).json("error occured when saving report");
  }
});

/*
 * Put/Update Requests
 */
//Updating the report by id
router.put("/:id", verifyTokenAndAdmin, async (req, res) => {
  try {
    const updatedStatistic = await Statistic.findByIdAndUpdate(
      req.params.id,
      {
        $set: req.body,
      },
      { new: true }
    );
    res.status(200).json(updatedStatistic);
  } catch (err) {
    res.status(500).json("Error has occured");
  }
});

/*
 * Delete Requests
 */
//Deleting a statistic
router.delete("/:id", verifyTokenAndAdmin, async (req, res) => {
  try {
    await Statistic.findByIdAndDelete(req.params.id);
    res.status(200).json(`${req.params.id} has been removed from the system`);
  } catch (err) {
    res.status(500).json("Error has occurred");
  }
});

module.exports = router;
