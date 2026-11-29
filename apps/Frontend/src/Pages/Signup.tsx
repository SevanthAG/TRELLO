import { Navbar } from "@/components/Landing";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { api } from "@/lib/api";
import { useState } from "react";
import { Link, useNavigate } from "react-router";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-sm space-y-6">
          <div className="flex flex-col items-center gap-3 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              <span className="bg-amber-300 rounded-xl">Sign</span>Up
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-3">
              <Input
                placeholder="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-10 rounded-xl px-3.5 text-base sm:text-sm"
              />

              <Input
                placeholder="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-10 rounded-xl px-3.5 text-base sm:text-sm"
              />
            </div>

            <div className="flex justify-center pt-1">
              <Button
                type="submit"
                className="w-36 h-10 rounded-xl font-semibold cursor-pointer"
              >
                SignUp
              </Button>
            </div>
          </form>

          <div className="text-center text-sm text-muted-foreground">
            <p>
              Already have an account?{" "}
              <Link
                to="/signin"
                className="text-primary font-medium hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Signup;
