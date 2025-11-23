import React, { useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Chrome } from "lucide-react";
import { GoogleAuthProvider, getAuth, signInWithPopup } from "firebase/auth";
import { initializeApp } from "firebase/app";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBdBv3uoH8wAZQ-zYP14nRbXpL1CIUX7oI",
  authDomain: "project-836ae.firebaseapp.com",
  projectId: "project-836ae",
  storageBucket: "project-836ae.appspot.com",
  messagingSenderId: "222488223115",
  appId: "1:222488223115:web:7e878985de314ffc10638e",
  measurementId: "G-VD8T0R6M9Y",
};

// Initialize Firebase app only once
initializeApp(firebaseConfig);

interface LoginCardProps {
  onLogin: ( name: string ) => void;
  onClose: () => void;
}

const LoginCard = ({ onLogin, onClose }: LoginCardProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleGoogleAuth = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const auth = getAuth();
      const result = await signInWithPopup(auth, provider);
      const idToken = await result.user.getIdToken();

      const response = await axios.post("http://localhost:6001/api/google-auth", { idToken });

      // Save session and call parent
      const initial = result.user.displayName?.charAt(0).toUpperCase() || "U";
       console.log("🧪 Google Display Name:", result.user.displayName);
      console.log("🧪 Extracted Initial:", initial);
      sessionStorage.setItem("userName", initial);
      sessionStorage.setItem("token", response.data.token);

      alert("✅ Logged in with Google");
      onLogin(initial);
      onClose();
    } catch (err) {
      console.error(err);
      alert("Google login failed. Try again.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = isLogin ? "http://localhost:6001/api/login" : "http://localhost:6001/api/register";
      const { data } = await axios.post(url, { email, password });

      const userInitial = email.charAt(0).toUpperCase();
      console.log("Initial  :   ", userInitial);
      sessionStorage.setItem("userName", userInitial);
      sessionStorage.setItem("token", data.token);

      alert("✅ Authentication successful");
      onLogin(userInitial );
      onClose();
    } catch (err: any) {
      const msg = err?.response?.data?.error || "❌ Authentication failed";
      alert(msg);
    }
  };

  return (
    <div className="flex h-full items-center justify-center p-10 bg-white/20 w-full max-w-2xl rounded-xl">
      <Card className="w-full max-w-2xl shadow-xl border-none">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-2xl font-bold bg-gradient-river bg-clip-text text-transparent">
            {isLogin ? "Welcome Back!" : "Join RiverBot"}
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            {isLogin
              ? "Sign in to continue your river conservation journey"
              : "Start your journey with river conservation"}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <Button variant="outline" className="w-full gap-2 h-12" onClick={handleGoogleAuth}>
            <Chrome className="h-5 w-5 text-primary" />
            Continue with Google
          </Button>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" variant="river" className="w-full h-12">
              {isLogin ? "Sign In" : "Create Account"}
            </Button>
          </form>

          <div className="text-center text-sm">
            <span className="text-muted-foreground">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
            </span>
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:underline font-medium"
            >
              {isLogin ? "Sign up" : "Sign in"}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginCard;
