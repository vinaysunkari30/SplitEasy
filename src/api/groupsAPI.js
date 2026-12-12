import api from "./api";

export const getGroups = async () => {
  const response = await api.get("/groups");
  return response.data;
};

export const createGroup = async (groupData) => {
  const response = await api.post("/groups", groupData);
  return response.data;
};

export const updateGroup = async (groupId, groupData) => {
  const response = await api.put(`/groups/${groupId}`, groupData);
  return response.data;
};

export const deleteGroup = async (groupId) => {
  const response = await api.delete(`/groups/${groupId}`);
  return response.data;
};

export const getGroupSettlements = async (groupId) => {
  const response = await api.get(`/groups/${groupId}/settlements`);
  return response.data;
};
