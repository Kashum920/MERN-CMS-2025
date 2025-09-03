import CommonForm from "@/components/common-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { signInFormControls, signUpFormControls } from "@/config";
import { AuthContext } from "@/context/auth-context";
import { BookCopy, GraduationCap, University, Shield, Eye, EyeOff } from "lucide-react";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";

function AuthPage() {
  const [activeTab, setActiveTab] = useState("signin");
  const [showPassword, setShowPassword] = useState(false);
  const {
    signInFormData,
    setSignInFormData,
    signUpFormData,
    setSignUpFormData,
    handleRegisterUser,
    handleLoginUser,
  } = useContext(AuthContext);

  function handleTabChange(value) {
    setActiveTab(value);
  }

  function checkIfSignInFormIsValid() {
    return (
      signInFormData &&
      signInFormData.userEmail !== "" &&
      signInFormData.password !== ""
    );
  }

  function checkIfSignUpFormIsValid() {
    return (
      signUpFormData &&
      signUpFormData.userName !== "" &&
      signUpFormData.userEmail !== "" &&
      signUpFormData.password !== ""
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-72 bg-blue-600/5 -skew-y-6 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/5 rounded-full translate-x-1/3 translate-y-1/3"></div>
      
      {/* Animated floating icons */}
      <div className="absolute top-1/4 left-1/4 animate-float">
        <BookCopy className="h-8 w-8 text-blue-600/20" />
      </div>
      <div className="absolute top-1/3 right-1/4 animate-float delay-1000">
        <GraduationCap className="h-10 w-10 text-indigo-600/20" />
      </div>
      <div className="absolute bottom-1/4 left-1/3 animate-float delay-2000">
        <University className="h-9 w-9 text-violet-600/20" />
      </div>

      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-blue-200/50 bg-white/80 backdrop-blur-sm z-10 relative">
        <Link to={"/"} className="flex items-center justify-center gap-2 group">
          <div className="p-2 bg-blue-600 rounded-lg group-hover:bg-blue-700 transition-colors">
            <BookCopy className="h-5 w-5 text-white" />
          </div>
          <span className="font-extrabold text-xl bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            COURSE HUB
          </span>
        </Link>
        <div className="ml-auto flex items-center gap-2 text-sm text-slate-500">
          <Shield className="h-4 w-4" />
          <span>Secure Academic Portal</span>
        </div>
      </header>
      
      <div className="flex items-center justify-center min-h-screen relative z-1 py-8">
        <div className="w-full max-w-md mx-4">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-slate-800 mb-2">University Learning Portal</h1>
            <p className="text-slate-600">Access your courses and academic resources</p>
          </div>
          
          <Tabs
            value={activeTab}
            defaultValue="signin"
            onValueChange={handleTabChange}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2 p-1 bg-slate-100 rounded-lg mb-6">
              <TabsTrigger 
                value="signin" 
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 rounded-md py-2 font-medium transition-all"
              >
                Sign In
              </TabsTrigger>
              <TabsTrigger 
                value="signup" 
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 rounded-md py-2 font-medium transition-all"
              >
                Create Account
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="signin" className="animate-fade-in">
              <Card className="p-6 space-y-4 border-0 shadow-lg rounded-xl bg-white/90 backdrop-blur-sm">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-xl text-slate-800">Welcome Back</CardTitle>
                  <CardDescription className="text-slate-600">
                    Enter your credentials to access your account
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 px-0 pb-0">
                  <CommonForm
                    formControls={signInFormControls}
                    buttonText={"Sign In"}
                    formData={signInFormData}
                    setFormData={setSignInFormData}
                    isButtonDisabled={!checkIfSignInFormIsValid()}
                    handleSubmit={handleLoginUser}
                  />
                  <div className="text-center pt-4 border-t border-slate-100">
                    <a href="#" className="text-sm text-blue-600 hover:text-blue-800 hover:underline">
                      Forgot your password?
                    </a>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="signup" className="animate-fade-in">
              <Card className="p-6 space-y-4 border-0 shadow-lg rounded-xl bg-white/90 backdrop-blur-sm">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-xl text-slate-800">Create Account</CardTitle>
                  <CardDescription className="text-slate-600">
                    Join our academic community
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 px-0 pb-0">
                  <CommonForm
                    formControls={signUpFormControls}
                    buttonText={"Create Account"}
                    formData={signUpFormData}
                    setFormData={setSignUpFormData}
                    isButtonDisabled={!checkIfSignUpFormIsValid()}
                    handleSubmit={handleRegisterUser}
                  />
                  <div className="text-center pt-4 border-t border-slate-100 text-sm text-slate-600">
                    By creating an account, you agree to our <a href="#" className="text-blue-600 hover:underline">Terms</a> and <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
          
          <div className="text-center mt-6 text-sm text-slate-600">
            <p>Need help? Contact <a href="mailto:support@university.edu" className="text-blue-600 hover:underline">IT Support</a></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;