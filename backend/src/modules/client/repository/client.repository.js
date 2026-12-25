const Client = require("../model/client.model");

const createClient = async (data) => {
  return await Client.create(data);
};

const getAllClients = async () => {
  return await Client.find({ isActive: true }).sort({ createdAt: -1 });
};

const getClientById = async (id) => {
  return await Client.findById(id);
};

const updateClient = async (id, data) => {
  return await Client.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

module.exports = {
  createClient,
  getAllClients,
  getClientById,
  updateClient,
};
