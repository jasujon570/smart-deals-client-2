import axios from "axios";
import useAuth from "./useAuth";
import { useEffect } from "react";

const instance = axios.create({
  baseURL: "http://localhost:3000",
});

const useAxiosSecure = () => {
  const { user } = useAuth();
  // set token in the header for all the api call using axiosSecure hook

  useEffect(() => {
    // request interceptor

    const requestInterceptor = instance.interceptors.request.use((config) => {
      console.log(config);
      config.headers.authorization = `Bearer ${user.accessToken}`;
      return config;
    });
    // response interceptor

    return () => {
      instance.interceptors.request.eject(requestInterceptor);
    };
  }, [user]);

  return instance;
};

export default useAxiosSecure;
