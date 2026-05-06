import ApiService from "./api-service";

export default class AuthService {
  static async register(userData) {
    return ApiService.post("/users/register", userData);
  }

  static async login(credentials) {
    const response = await ApiService.post("/users/login", credentials);
    if (!response.error) {
      this.setSession(response.value.data);
    }
    return response;
  }

  static async logout() {
    const response = await ApiService.post("/users/logout");
    this.clearSession();
    return response;
  }

  static async getCurrentUser() {
    return ApiService.get("/users/current-user");
  }

  // Session management helpers
  static setSession(data) {
    const { accessToken, refreshToken, user } = data;
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", refreshToken);
    localStorage.setItem("user", JSON.stringify(user));
  }

  static clearSession() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
  }

  static getUser() {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  }

  static isAuthenticated() {
    return !!localStorage.getItem("accessToken");
  }
}
