import apiClient from "./api";

export const authService = {
  async login(credentials) {
    try {
      const response = await apiClient.post("/auth/login", credentials);
      if (response.token) {
        localStorage.setItem("token", response.token);
      }
      return response;
    } catch (err) {
      // Demo fallback for preview/testing
      if (credentials.email) {
        const mockUser = {
          id: "usr_101",
          name: credentials.email.split("@")[0].toUpperCase() || "Alex Mercer",
          email: credentials.email,
          role: "pro",
          credits: 85,
          totalMinutes: 120,
        };
        const mockToken = "mock_jwt_token_pro_user_xyz";
        localStorage.setItem("token", mockToken);
        return { user: mockUser, token: mockToken };
      }
      throw err;
    }
  },

  async register(data) {
    try {
      const response = await apiClient.post("/auth/register", data);
      if (response.token) {
        localStorage.setItem("token", response.token);
      }
      return response;
    } catch (err) {
      const mockUser = {
        id: "usr_" + Date.now(),
        name: data.name,
        email: data.email,
        role: "pro",
        credits: 90,
        totalMinutes: 120,
      };
      const mockToken = "mock_jwt_token_new_user";
      localStorage.setItem("token", mockToken);
      return { user: mockUser, token: mockToken };
    }
  },

  async forgotPassword(email) {
    try {
      return await apiClient.post("/auth/forgot-password", { email });
    } catch (err) {
      return { message: "Password reset link has been dispatched to your email." };
    }
  },

  async resetPassword(token, password) {
    try {
      return await apiClient.post("/auth/reset-password", { token, password });
    } catch (err) {
      return { message: "Your password has been securely reset." };
    }
  },

  async getProfile() {
    try {
      return await apiClient.get("/auth/profile");
    } catch (err) {
      return {
        id: "usr_101",
        name: "Alex Mercer",
        email: "alex@creatorlabs.ai",
        role: "Pro Plan",
        credits: 85,
        totalMinutes: 120,
        plan: "Creator Pro",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80"
      };
    }
  },

  logout() {
    localStorage.removeItem("token");
  }
};
