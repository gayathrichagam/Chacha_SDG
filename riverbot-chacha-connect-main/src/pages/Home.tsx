import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AnimatedCharacter } from "@/components/AnimatedCharacter";
import LoginCard from "@/components/LoginCard";
import Navbar from "@/components/Navbar";

export const Home = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(() => sessionStorage.getItem("isLoggedIn") === "true");
  const [showLogin, setShowLogin] = useState(() => !isLoggedIn);
  const [userName, setUserName] = useState(() => sessionStorage.getItem("userName") || "");

  const handleLogin = (name) => {
    setIsLoggedIn(true);
    setUserName(name);
    sessionStorage.setItem("isLoggedIn", "true");
    sessionStorage.setItem("userName", name);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName("");
    sessionStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("userName");
    setShowLogin(true);
  };

  const triggerLogin = () => {
    setShowLogin(true);
  };

  useEffect(() => {
    document.body.style.overflow = showLogin ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showLogin]);

  return (
    <div className="bg-gradient-nature relative">
      <div className="sticky top-0 z-50">
        <Navbar
          isLoggedIn={isLoggedIn}
          userName={userName}
          onLogout={handleLogout}
          onLoginClick={triggerLogin}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-50 z-0" />

      {/* Login Slide Panel */}
      <div
        className={`fixed top-0 right-0 h-screen w-full sm:w-[500px] bg-white/20 backdrop-blur-sm shadow-lg transform transition-transform duration-1000 z-50 ease-in-out ${
          showLogin ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <LoginCard
          onLogin={(name) => handleLogin(name)}
          onClose={() => setShowLogin(false)}
        />
      </div>

      {showLogin && <div className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm" />}

      {/* Main Content */}
      <div
        className={`relative z-10 h-[calc(100vh-64px)] flex items-center justify-center p-4 transition-all duration-500 ${
          showLogin ? "blur-sm pointer-events-none" : ""
        }`}
      >
        <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-3 gap-8 items-center">
          <div className="hidden lg:flex justify-center">
            <AnimatedCharacter />
          </div>

          <div className="space-y-8 text-center lg:text-left lg:col-span-1 w-[600px]">
            <div className="space-y-6 pl-20">
              <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                <span className="bg-gradient-river bg-clip-text text-transparent">ChachaConnect</span>
                <br />
                <motion.h2
                    initial={{ opacity: 0, y: -100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="text-foreground text-4xl"
                  >
                    Tales for better tomorrow 
                </motion.h2>
              </h1>

              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                 Welcome to a fun space where kids learn to care for people and the planet.
                 Explore how to fight hunger, save water, and use clean energy.
                 Learn to reduce waste, protect nature, and take climate action.
                 Every child can be a hero and help build a better, greener world.
              </p>

              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <span className="text-sm font-medium">AI-Powered Stories</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-2">
                  <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
                  <span className="text-sm font-medium">Awareness-Driven Platform for kids</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-2">
                  <div className="w-2 h-2 bg-[hsl(20,85%,55%)] rounded-full animate-pulse" />
                  <span className="text-sm font-medium">Interactive Learning</span>
                </div>
              </div>
            </div>

            <div className="lg:hidden">
              <AnimatedCharacter />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-primary/10 to-transparent z-0" />

      {/* Footer */}
      <footer className="relative z-10 mt-12">
        <div className="text-center py-4 text-xs text-muted-foreground bg-background/50 border-t border-border">
          © {new Date().getFullYear()} ChachaConnect. All rights reserved.
        </div>
      </footer>
    </div>
  );
};


