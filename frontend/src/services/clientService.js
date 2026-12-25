import api from "../api/axios";

const getClients = async () => {
  const response = await api.get("/clients");
  return response.data;
};

const createClient = async (clientData) => {
  const response = await api.post("/clients", clientData);
  return response.data;
};

const clientService = {
  getClients,
  createClient,
};

export default clientService;
