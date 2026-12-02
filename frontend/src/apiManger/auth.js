import AxiosInstances from ".";

const authApi = {
  signup: (data) => AxiosInstances.post("/auth/signup", data),
  verifyOtp: (data) => AxiosInstances.post("/auth/verify-otp", data),
  resendOtp: (data) => AxiosInstances.post("/auth/resend-otp", data),
  signin: (data) => AxiosInstances.post("/auth/signin", data),
  googleLogin: (data) => AxiosInstances.post("/auth/google", data),
};

export default authApi;