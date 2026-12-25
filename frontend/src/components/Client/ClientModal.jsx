import { useState, useEffect } from "react";
import clientService from "../../services/clientService";
import projectService from "../../services/projectService";

function ClientModal({ projectId, currentClient, currentClientName, onClose, onClientUpdated }) {
  const [clients, setClients] = useState([]);
  const [selectedClientId, setSelectedClientId] = useState(currentClient?._id || currentClient || "");
  const [customClientName, setCustomClientName] = useState(currentClientName || "");
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [newClient, setNewClient] = useState({ name: "", companyName: "", email: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const res = await clientService.getClients();
        if (res?.data) {
          setClients(res.data);
        }
      } catch (err) {
        console.error("Error fetching clients:", err);
      }
    };
    fetchClients();
  }, []);

  const handleSave = async () => {
    setLoading(true);
    setError("");
    try {
      let finalClientId = selectedClientId;
      let finalClientName = customClientName;

      if (isCreatingNew) {
        if (!newClient.name.trim()) {
          setError("Client name is required");
          setLoading(false);
          return;
        }
        const created = await clientService.createClient(newClient);
        if (created?.data) {
          finalClientId = created.data._id;
          finalClientName = created.data.name;
        }
      } else if (selectedClientId) {
        const selected = clients.find((c) => c._id === selectedClientId);
        if (selected) {
          finalClientName = selected.name || selected.companyName;
        }
      }

      const res = await projectService.assignClient(projectId, finalClientId || null, finalClientName || "");
      if (res?.success) {
        onClientUpdated?.(res.data);
        onClose();
      } else {
        // Fallback update if API response structure varies
        onClientUpdated?.({
          ...res,
          client: finalClientId ? { _id: finalClientId, name: finalClientName } : null,
          clientName: finalClientName,
        });
        onClose();
      }
    } catch (err) {
      console.error(err);
      setError("Failed to update client assignment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-gray-100 space-y-5">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <h3 className="text-base font-bold text-gray-900">Assign Client</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 font-bold text-sm"
          >
            ✕
          </button>
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 p-3 text-xs font-medium text-red-600">
            {error}
          </div>
        )}

        <div className="space-y-4">
          {!isCreatingNew ? (
            <div className="space-y-2">
              <label className="block text-xs font-medium text-gray-600">Client</label>
              <select
                value={selectedClientId}
                onChange={(e) => {
                  setSelectedClientId(e.target.value);
                  const found = clients.find((c) => c._id === e.target.value);
                  if (found) setCustomClientName(found.name || found.companyName);
                }}
                className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-700 outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED]"
              >
                <option value="">Select Client for this project</option>
                {clients.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name} {c.companyName ? `(${c.companyName})` : ""}
                  </option>
                ))}
              </select>

              <div className="pt-2 flex justify-between items-center text-xs">
                <button
                  type="button"
                  onClick={() => setIsCreatingNew(true)}
                  className="font-medium text-[#7C3AED] hover:underline"
                >
                  + Add New Client
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Client Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Acme Corp"
                  value={newClient.name}
                  onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 p-2.5 text-sm outline-none focus:border-[#7C3AED]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Company</label>
                <input
                  type="text"
                  placeholder="Company Name"
                  value={newClient.companyName}
                  onChange={(e) => setNewClient({ ...newClient, companyName: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 p-2.5 text-sm outline-none focus:border-[#7C3AED]"
                />
              </div>
              <button
                type="button"
                onClick={() => setIsCreatingNew(false)}
                className="text-xs font-medium text-gray-500 hover:underline"
              >
                ← Back to Client Selection
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-gray-200 px-6 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={loading}
            className="rounded-xl bg-[#7C3AED] px-8 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#6D28D9] transition"
          >
            {loading ? "Assigning..." : "Assign"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ClientModal;

