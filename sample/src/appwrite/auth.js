import { Client, Account, ID } from 'appwrite';

export class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
            .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);
        this.account = new Account(this.client);
    }

    // Create account with email and password
    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create(
                ID.unique(),
                email,
                password,
                name
            );

            if (userAccount) {
                // Automatically log in after successful registration
                return await this.login({ email, password });
            } else {
                return userAccount;
            }
        } catch (error) {
            console.error("Error while creating account:", error);
            throw new Error(error.message || "Failed to create account");
        }
    }

    // Login with email and password
    async login({ email, password }) {
        try {
            const session = await this.account.createEmailPasswordSession(email, password);
            return session;
        } catch (error) {
            console.error("Error while logging in:", error);
            throw new Error(error.message || "Failed to login");
        }
    }

    // Get current user
    async getCurrentUser() {
        try {
            const user = await this.account.get();
            return user;
        } catch (error) {
            console.error("Error while fetching current user:", error);
            return null;
        }
    }

    // Logout - delete current session
    async logout() {
        try {
            await this.account.deleteSession('current');
            return { success: true };
        } catch (error) {
            console.error("Error while logging out:", error);
            throw new Error(error.message || "Failed to logout");
        }
    }

    // Logout from all devices
    async logoutFromAllDevices() {
        try {
            await this.account.deleteSessions();
            return { success: true };
        } catch (error) {
            console.error("Error while logging out from all devices:", error);
            throw new Error(error.message || "Failed to logout from all devices");
        }
    }

    // Update user preferences
    async updatePreferences(prefs) {
        try {
            const user = await this.account.updatePrefs(prefs);
            return user;
        } catch (error) {
            console.error("Error while updating preferences:", error);
            throw new Error(error.message || "Failed to update preferences");
        }
    }

    // Update user name
    async updateName(name) {
        try {
            const user = await this.account.updateName(name);
            return user;
        } catch (error) {
            console.error("Error while updating name:", error);
            throw new Error(error.message || "Failed to update name");
        }
    }
}

const authService = new AuthService();
export default authService;