const BillingService = require("../service/billing.service");
const UserService = require("../service/user.service");

exports.getCurrentUsage = async (req, res) => {
  try {
    const UserId = Number(req.params.id);

    const data = await BillingService.getCurrentUsage(UserId);
    console.log(data);
    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Internal Server Error", details: error.message });
  }
};

exports.getBillingInfo = async (req, res) => {
  try {
    const UserId = Number(req.params.id);
    const data = await BillingService.getBillingInfo(UserId);
    res.status(200).json(data);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Internal Server Error", details: error.message });
  }
};

exports.createUser = async (req, res) => {
  try {
    const user = await UserService.createUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Internal Server Error", details: error.message });
  }
};
