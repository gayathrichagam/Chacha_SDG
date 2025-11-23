import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import LoginCard from "@/components/LoginCard";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);

    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll get back to you soon!",
    });

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar isLoggedIn={isLoggedIn} userName={userName} onLogout={handleLogout} onLoginClick={handleLoginClick} />
      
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
        <div className="text-center space-y-6 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-river bg-clip-text text-transparent">Contact Us</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions, suggestions, or want to report an issue? We'd love to hear from you!
          </p>
        </div>

        {/* Centered Contact Form */}
        <div className="max-w-xl mx-auto">
          <Card className="shadow-card border-primary/10">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Send us a Message</CardTitle>
              <CardDescription className="text-center">
                Fill out the form below and we'll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us how we can help you..."
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    required
                  />
                </div>

                <Button type="submit" variant="river" className="w-full">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 mt-12">
        <div className="text-center py-4 text-xs text-muted-foreground bg-background/50 border-t border-border">
          © {new Date().getFullYear()} ChachaConnect. All rights reserved.
        </div>
      </footer>
    </div>
  );
};
