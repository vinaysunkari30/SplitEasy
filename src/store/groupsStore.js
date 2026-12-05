import { create } from "zustand";
import {
  getGroups,
  createGroup,
  updateGroup,
  deleteGroup,
} from "../api/groupsAPI";

const groupsStore = create((set) => ({
  groups: [],
  loading: false,

  fetchGroups: async () => {
    set({ loading: true });

    try {
      const response = await getGroups();
      set({ groups: response.groups });
    } catch (error) {
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  addGroup: async (groupData) => {
    set({ loading: true });

    try {
      const response = await createGroup(groupData);

      set((state) => ({
        groups: [response.group, ...state.groups],
      }));

      return response.group;
    } finally {
      set({ loading: false });
    }
  },

  editGroup: async (groupId, groupData) => {
    const response = await updateGroup(groupId, groupData);

    set((state) => ({
      groups: [
        response.group,
        ...state.groups.filter((group) => group._id !== groupId),
      ],
    }));

    return response.group;
  },

  removeGroup: async (groupId) => {
    await deleteGroup(groupId);

    set((state) => ({
      groups: state.groups.filter((group) => group._id !== groupId),
    }));
  },
}));

export default groupsStore;
