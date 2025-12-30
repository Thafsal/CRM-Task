
const Customer = require("../models/Customer");

exports.getCustomers = async (req, res) => {
  res.json(await Customer.find());
};

exports.addCustomer = async (req, res) => {
  const customer = new Customer(req.body);
  await customer.save();
  res.status(201).json(customer);
};
