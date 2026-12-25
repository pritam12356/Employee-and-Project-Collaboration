const {
  createClient,
  getAllClients,
  getClientById,
  updateClient,
} = require("../repository/client.repository");

const createClientService = async (data) => {
  if (!data.name) {
    return {
      success: false,
      statusCode: 400,
      message: "Client name is required",
    };
  }
  const client = await createClient(data);
  return {
    success: true,
    statusCode: 201,
    message: "Client created successfully",
    data: client,
  };
};

const getAllClientsService = async () => {
  const clients = await getAllClients();
  return {
    success: true,
    statusCode: 200,
    count: clients.length,
    data: clients,
  };
};

const getClientByIdService = async (id) => {
  const client = await getClientById(id);
  if (!client || !client.isActive) {
    return {
      success: false,
      statusCode: 404,
      message: "Client not found",
    };
  }
  return {
    success: true,
    statusCode: 200,
    data: client,
  };
};

module.exports = {
  createClientService,
  getAllClientsService,
  getClientByIdService,
};
