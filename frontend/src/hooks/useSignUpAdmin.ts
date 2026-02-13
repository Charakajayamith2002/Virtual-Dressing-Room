import { useState } from "react";
import axios from "axios";
import { useAuthContextAdmin } from "./useAuthContextAdmin";
// import any necessary services if needed, similar to cartService

export const useRegisterAdmin = () => {
  const [isLoading, setLoading] = useState(false);
  const { dispatch }: any = useAuthContextAdmin();

  const registerAdmin = async (
    fullName: string,
    email: string,
    password: string
  ) => {
    setLoading(true);

    try {
      // send a request to the register admin endpoint
      const response = await axios.post("http://localhost:3001/admin/register", {
        fullName,
        email,
        password,
      });

      // save the admin to the localStorage
      localStorage.setItem("admin", JSON.stringify(response.data));

      // if you have any additional services for admin (similar to cartService), call them here
      // await someService.someMethod(response.data._id, response.data.accessToken);

      // update the auth context
      dispatch({ type: "LOGIN", payload: response.data });
    } catch (error: any) {
      // set loading false
      setLoading(false);
      // set error message
      return error.response.data.error;
    } finally {
      setLoading(false);
    }
  };

  return { registerAdmin, isLoading };
};
