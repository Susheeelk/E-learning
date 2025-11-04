import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useLoginUserMutation,
  useRegisterUserMutation,
} from "@/features/api/authApi";
import { Loader2, GraduationCap } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Login = () => {
  const [activeTab, setActiveTab] = useState("login"); // <-- new state to control tab switching
  const [signupInput, setSignupInput] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loginInput, setLoginInput] = useState({ email: "", password: "" });

  const [
    registerUser,
    { data: registerData, error: registerError, isLoading: registerIsLoading, isSuccess: registerIsSuccess },
  ] = useRegisterUserMutation();

  const [
    loginUser,
    { data: loginData, error: loginError, isLoading: loginIsLoading, isSuccess: loginIsSuccess },
  ] = useLoginUserMutation();

  const navigate = useNavigate();

  const changeInputHandler = (e, type) => {
    const { name, value } = e.target;
    if (type === "signup") setSignupInput({ ...signupInput, [name]: value });
    else setLoginInput({ ...loginInput, [name]: value });
  };

  const handleRegistration = async (type) => {
    const inputData = type === "signup" ? signupInput : loginInput;
    const action = type === "signup" ? registerUser : loginUser;
    await action(inputData);
  };

  useEffect(() => {
    // ✅ Handle Signup
    if (registerIsSuccess && registerData) {
      toast.success(registerData.message || "Signup successful.");

      // Clear signup inputs
      setSignupInput({ name: "", email: "", password: "" });

      // Switch to login tab
      setActiveTab("login");
    }

    if (registerError)
      toast.error(registerError?.data?.message || "Signup failed.");

    // ✅ Handle Login
    if (loginIsSuccess && loginData) {
      toast.success(loginData.message || "Login successful.");
      navigate("/");
    }

    if (loginError) toast.error(loginError?.data?.message || "Login failed.");
  }, [loginIsSuccess, registerIsSuccess, loginError, registerError]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6 sm:p-8 border border-gray-100 dark:border-gray-800">
        {/* Logo / Heading */}
        <div className="flex flex-col items-center mb-6">
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap size={32} className="text-indigo-600 dark:text-indigo-400" />
            <h1 className="font-extrabold text-2xl text-gray-800 dark:text-gray-100">
              E-Learning
            </h1>
          </div>
          <p className="text-gray-500 text-sm text-center dark:text-gray-400">
            Learn anytime, anywhere — Empower your future today.
          </p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
            <TabsTrigger
              value="signup"
              className="rounded-lg text-sm font-medium data-[state=active]:bg-indigo-600 data-[state=active]:text-white"
            >
              Signup
            </TabsTrigger>
            <TabsTrigger
              value="login"
              className="rounded-lg text-sm font-medium data-[state=active]:bg-indigo-600 data-[state=active]:text-white"
            >
              Login
            </TabsTrigger>
          </TabsList>

          {/* Signup */}
          <TabsContent value="signup">
            <Card className="border-0 shadow-none bg-transparent">
              <CardHeader className="px-0">
                <CardTitle className="text-lg font-semibold">Create an Account</CardTitle>
                <CardDescription>Join us and start your learning journey!</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 px-0">
                <div>
                  <Label>Name</Label>
                  <Input
                    type="text"
                    name="name"
                    value={signupInput.name}
                    onChange={(e) => changeInputHandler(e, "signup")}
                    placeholder="Eg. John Doe"
                    required
                  />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input
                    type="email"
                    name="email"
                    value={signupInput.email}
                    onChange={(e) => changeInputHandler(e, "signup")}
                    placeholder="Eg. john@example.com"
                    required
                  />
                </div>
                <div>
                  <Label>Password</Label>
                  <Input
                    type="password"
                    name="password"
                    value={signupInput.password}
                    onChange={(e) => changeInputHandler(e, "signup")}
                    placeholder="******"
                    required
                  />
                </div>
              </CardContent>
              <CardFooter className="px-0">
                <Button
                  disabled={registerIsLoading}
                  onClick={() => handleRegistration("signup")}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
                >
                  {registerIsLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
                    </>
                  ) : (
                    "Create Account"
                  )}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          {/* Login */}
          <TabsContent value="login">
            <Card className="border-0 shadow-none bg-transparent">
              <CardHeader className="px-0">
                <CardTitle className="text-lg font-semibold">Welcome Back</CardTitle>
                <CardDescription>Login to access your account.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 px-0">
                <div>
                  <Label>Email</Label>
                  <Input
                    type="email"
                    name="email"
                    value={loginInput.email}
                    onChange={(e) => changeInputHandler(e, "login")}
                    placeholder="Eg. john@example.com"
                    required
                  />
                </div>
                <div>
                  <Label>Password</Label>
                  <Input
                    type="password"
                    name="password"
                    value={loginInput.password}
                    onChange={(e) => changeInputHandler(e, "login")}
                    placeholder="******"
                    required
                  />
                </div>
              </CardContent>
              <CardFooter className="px-0">
                <Button
                  disabled={loginIsLoading}
                  onClick={() => handleRegistration("login")}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
                >
                  {loginIsLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
                    </>
                  ) : (
                    "Login"
                  )}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Login;
