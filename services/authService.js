import { account } from "@/services/appwrite";
import { ID } from "react-native-appwrite";

const authService = {
  // Register User
  async register(email, password) {
    try {
      const response = await account.create(ID.unique(), email, password);
      return response;
    } catch (error) {
      // console.error("Error registering user!", error.message);
      return { error: error.message };
    }
  },
  //   Login User
  async login(email, password) {
    try {
      const response = await account.createEmailPasswordSession(
        email,
        password
      );
      return response;
    } catch (error) {
      console.error(error.message);
      return { error: error.message || "Login failed" };
    }
  },

  //   Get Logged In User
  async getUser() {
    try {
      return await account.get();
    } catch (error) {
      // console.error("Error fetching user!", error.message);
      return null;
    }
  },

  //   Logout User
  async logout() {
    try {
      await account.deleteSession("current");
    } catch (error) {
      console.error("Error Logging out!", error.message);
      return { error: error.message || "Logout failed" };
    }
  },
};

export default authService;
