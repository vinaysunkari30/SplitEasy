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
  error: null,

  fetchGroups: async () => {
    try {
      set({ loading: true, error: null });

      const response = await getGroups();
      set({
        groups: response.groups || [],
        loading: false,
      });
    } catch (error) {
      set({
        error: error.response?.data?.message || "Failed to fetch groups.",
        loading: false,
      });

      throw error;
    }
  },

  addGroup: async (groupData) => {
    try {
      set({ loading: true, error: null });

      const response = await createGroup(groupData);

      set((state) => ({
        groups: [response.group, ...state.groups],
      }));

      return response.group;
    } catch (error) {
      set({
        error: error.response?.data?.message || "Failed to add group.",
      });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  editGroup: async (groupId, groupData) => {
    try {
      set({ loading: true, error: null });
      const response = await updateGroup(groupId, groupData);
      set((state) => ({
        groups: [
          response.group,
          ...state.groups.filter((group) => group._id !== groupId),
        ],
      }));

      return response.group;
    } catch (error) {
      set({
        error: error.response?.data?.message || "Failed to update group.",
      });

      throw error;
    } finally {
      set({ loading: false });
    }
  },

  removeGroup: async (groupId) => {
    try {
      set({ loading: true, error: null });

      await deleteGroup(groupId);

      set((state) => ({
        groups: state.groups.filter((group) => group._id !== groupId),
      }));
    } catch (error) {
      set({
        error: error.response?.data?.message || "Failed to delete group.",
      });

      throw error;
    } finally {
      set({ loading: false });
    }
  },
}));

export default groupsStore;
