const {
  createClientService,
  getAllClientsService,
  getClientByIdService,
} = require("../service/client.service");

const createClient = async (req, res) => {
  try {
    const result = await createClientService(req.body);
    return res.status(result.statusCode || 201).json(result);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getAllClients = async (req, res) => {
  try {
    const result = await getAllClientsService();
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getClientById = async (req, res) => {
  try {
    const result = await getClientByIdService(req.params.id);
    return res.status(result.statusCode || 200).json(result);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createClient,
  getAllClients,
  getClientById,
};
