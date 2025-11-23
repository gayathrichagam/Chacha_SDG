import Navbar from "@/components/Navbar";
import LoginCard from "@/components/LoginCard";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Globe, Droplets, Utensils, Bolt, Recycle, CloudSun, Leaf, Home } from "lucide-react";
import { useEffect, useState } from "react";

export const About = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => sessionStorage.getItem("isLoggedIn") === "true");
  const [userName, setUserName] = useState(() => sessionStorage.getItem("userName") || "");
  const [showLoginCard, setShowLoginCard] = useState(false);

  useEffect(() => {
    const handleStorage = () => {
      setIsLoggedIn(sessionStorage.getItem("isLoggedIn") === "true");
      setUserName(sessionStorage.getItem("userName") || "");
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("userName");
    setIsLoggedIn(false);
    setUserName("");
  };

  const handleLoginClick = () => {
    setShowLoginCard(true);
  };

  const handleLoginSuccess = (name: string) => {
    setIsLoggedIn(true);
    setUserName(name);
    sessionStorage.setItem("isLoggedIn", "true");
    sessionStorage.setItem("userName", name);
    setShowLoginCard(false);
  };

  const features = [
    {
      icon: Utensils,
      title: "Zero Hunger",
      description: "Discover how growing food the right way can help fight hunger and keep everyone healthy.",
    },
    {
      icon: Droplets,
      title: "Clean Water & Sanitation",
      description: "Learn why clean water and toilets are important for health and how we can keep our water safe.",
    },
    {
      icon: Bolt,
      title: "Affordable & Clean Energy",
      description: "Explore fun facts about solar and wind energy and how they help the planet stay clean.",
    },
    {
      icon: Recycle,
      title: "Responsible Consumption & Production",
      description: "Understand how reusing, recycling, and saving resources can make a big difference.",
    },
    {
      icon: CloudSun,
      title: "Climate Action",
      description: "Find out how kids can help fight climate change by making simple eco-friendly choices every day.",
    },
    {
      icon: Leaf,
      title: "Life on Land",
      description: "Protect animals, trees, and forests by learning how to care for nature and land habitats.",
    },
    {
      icon: Home,
      title: "Sustainable Cities & Communities",
      description: "Discover how to make cities clean, green, and safe for everyone to live and play in.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-nature relative">
      <div className="sticky top-0 z-50">
        <Navbar
          isLoggedIn={isLoggedIn}
          userName={userName}
          onLogout={handleLogout}
          onLoginClick={handleLoginClick}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-50 z-0" />

      {/* Login card appears only when triggered */}
      {showLoginCard && (
        <div className="fixed top-0 right-0 h-screen w-full sm:w-[500px] bg-white/20 backdrop-blur-sm shadow-lg transform transition-transform duration-1000 z-50 ease-in-out">
          <div
            className="absolute inset-0 backdrop-blur-sm"
            onClick={() => setShowLoginCard(false)}
          />
          <div className="absolute right-0 top-0 h-full w-full shadow-xl animate-slide-in z-50">
            <LoginCard
              onLogin={handleLoginSuccess}
              onClose={() => setShowLoginCard(false)}
            />
          </div>
        </div>
      )}

      {showLoginCard && (
      <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm " />
      )}


      <div className="container mx-auto px-4 py-12">
        <div className="text-center space-y-6 mb-16">
          <h1 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-river bg-clip-text text-transparent">About</span>
          </h1>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              ChachaConnect is a fun AI chatbot that helps kids learn about saving the planet through the Sustainable Development Goals. Guided by Chacha Chaudhary, children explore topics like clean water, no hunger, and climate action in simple and exciting ways turning learning into a playful adventure for a better world.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-gradient-river rounded-full flex items-center justify-center shadow-floating">
              <Globe className="w-10 h-10 text-white" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="shadow-card border-primary/10 hover:shadow-floating transition-all duration-300 hover:-translate-y-2 backdrop-blur-md"
            >
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-river rounded-lg flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-gradient-river text-white shadow-floating">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl md:text-3xl">Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-lg leading-relaxed max-w-2xl mx-auto">
              To make few Sustainable Development Goals (SDGs) accessible, engaging, and actionable for everyone through the power of AI and storytelling. Together with Chacha Chaudhary, we aim to inspire a new generation of young changemakers for a better and greener world.
            </p>
            <div className="flex justify-center items-center gap-2 text-sm opacity-90">
              <Globe className="w-4 h-4" />
              <span></span>
            </div>
          </CardContent>
        </Card>
      </div>

      <footer className="relative z-10 mt-12">
        <div className="text-center py-4 text-xs text-muted-foreground bg-background/50 border-t border-border">
          © {new Date().getFullYear()} ChachaConnect. All rights reserved.
        </div>
      </footer>
    </div>
  );
};
