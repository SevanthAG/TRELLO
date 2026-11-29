import { toast } from "@/components/ui/toast";
import { api } from "@/lib/api";
import { useNavigate } from "react-router";

export const useAuth = (email: string, password: string) => {
  const navigate = useNavigate();

  const handleSignin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const data = {
        email,
        password,
      };

      await api.post("/auth/signin", data);

      toast.add({
        title: "Signin successful!",
        description: "Logged in Succssful.",
        type: "success",
      });
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      toast.add({
        title: "Signin failed",
        description: "Unable to signin. Please try again.",
        type: "error",
      });
    }
  };

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const data = {
        email,
        password,
      };

      await api.post("/auth/signup", data);

      toast.add({
        title: "Signup successful!",
        description: "Your account has been created.",
        type: "success",
      });

      navigate("/signin");
    } catch (error) {
      console.log("Error during signup:", error);

      toast.add({
        title: "Signup failed",
        description: "Unable to create your account. Please try again.",
        type: "error",
      });
    }
  };

  return { handleSignin, handleSignUp };
};
