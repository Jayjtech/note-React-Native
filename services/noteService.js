import databaseService from "@/services/databaseService";
import { ID, Query } from "react-native-appwrite";

// Appwrite database and collection ids
const dbId = process.env.EXPO_PUBLIC_APPWRITE_DB_ID;
const colId = process.env.EXPO_PUBLIC_APPWRITE_COL_NOTES_ID;

const noteService = {
  // Get notes
  async getNotes(userId) {
    if (!userId) {
      console.error("User ID is required to fetch notes.");
      return {
        data: [],
        error: "User ID is missing",
      };
    }

    try {
      const response = await databaseService.getDocuments(dbId, colId, [
        Query.equal("user_id", userId),
      ]);
      return response;
    } catch (error) {
      console.error("Error fetching notes:", error.message);
      return {
        data: [],
        error: "User ID is missing",
      };
    }
  },

  //   Add note
  async addNote(user_id, text) {
    if (!text) return { error: "Note text cannot be empty!" };

    // Payload
    const data = {
      text,
      user_id,
    };

    const response = await databaseService.createDocument(
      dbId,
      colId,
      data,
      ID.unique()
    );

    if (response?.error) {
      return { error: response.error };
    }

    return { success: true };
  },

  //   Update note
  async updateNote(id, text) {
    const response = await databaseService.updateDocument(dbId, colId, id, {
      text,
    });

    if (response?.error) {
      return { error: response.error };
    }

    return { data: response };
  },

  //   Delete note
  async deleteNote(id) {
    const response = await databaseService.deleteDocument(dbId, colId, id);
    if (response?.error) {
      return { error: response.error };
    }
    return { data: response };
  },
};

export default noteService;
