import { useState, useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Send, Mic } from "lucide-react";
import riverImage from "@/assets/river.png";
import chachaImage from "@/assets/chacha_face.png";
import LoginCard from "@/components/LoginCard";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

// Check for browser speech recognition support
const SpeechRecognition =
  (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
const recognition = SpeechRecognition ? new SpeechRecognition() : null;

if (recognition) {
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.continuous = false;
}

export const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hey there! I’m Chacha Chaudhary, your SDG buddy. Let’s team up to learn, care, and protect our planet!",
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [storyMode, setStoryMode] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => sessionStorage.getItem("isLoggedIn") === "true"
  );
  const [userName, setUserName] = useState(
    () => sessionStorage.getItem("userName") || ""
  );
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

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");

    const selectedGoal = sessionStorage.getItem("selectedGoal") || "sdg_6";

    try {
      const res = await fetch("http://localhost:5000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: inputMessage,
          story_mode: storyMode,
          sdg: selectedGoal,
        }),
      });

      const data = await res.json();

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content:
          data.answer || "Hmm... I couldn’t come up with an answer.",
        isUser: false,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      const errorMsg: Message = {
        id: (Date.now() + 2).toString(),
        content: "Oops! Something went wrong. Please try again.",
        isUser: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Voice recognition toggle
  const toggleRecording = () => {
    if (!recognition) {
      alert("Speech recognition not supported in this browser.");
      return;
    }

    if (!isRecording) {
      recognition.start();
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputMessage(transcript);
      };
      recognition.onend = () => setIsRecording(false);
    } else {
      recognition.stop();
    }
    setIsRecording(!isRecording);
  };

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div className="min-h-screen relative">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url(${riverImage})`,
          filter: "brightness(0.7)",
        }}
      />
      <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]" />

      <Navbar
        isLoggedIn={isLoggedIn}
        userName={userName}
        onLogout={handleLogout}
        onLoginClick={handleLoginClick}
      />

      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-50 z-0" />

      {showLoginCard && (
        <>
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
          <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" />
        </>
      )}

      <div className="relative z-10 container mx-auto px-4 py-8 h-[calc(100vh-4rem)]">
        <div className="flex justify-center items-center h-full">
          <Card className="w-full max-w-4xl h-[600px] bg-background/95 backdrop-blur-lg shadow-floating border-primary/20">
            <CardHeader className="border-b border-border/50">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <img
                    src={chachaImage}
                    alt="Chacha Chaudhary"
                    className="w-10 h-10 rounded-full border-2 border-primary"
                  />
                  <div>
                    <h3 className="font-semibold">ChachaConnect</h3>
                    <p className="text-sm text-muted-foreground">
                      Tales for better tomorrow
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="story-mode" className="text-sm">
                      Story Mode
                    </Label>
                    <Switch
                      id="story-mode"
                      checked={storyMode}
                      onCheckedChange={setStoryMode}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Label htmlFor="theme-toggle" className="text-sm">
                      Dark Theme
                    </Label>
                    <Switch
                      id="theme-toggle"
                      checked={isDarkTheme}
                      onCheckedChange={toggleTheme}
                    />
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="flex-1 p-0 h-[400px] overflow-y-auto">
              <div className="p-6 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.isUser
                        ? "justify-end"
                        : "justify-start"
                    } animate-fade-in-up`}
                  >
                    <div
                      className={`flex gap-3 max-w-[80%] ${
                        message.isUser
                          ? "flex-row-reverse"
                          : "flex-row"
                      }`}
                    >
                      {!message.isUser && (
                        <img
                          src={chachaImage}
                          alt="Chacha"
                          className="w-8 h-8 rounded-full border border-primary/20 flex-shrink-0"
                        />
                      )}
                      <div
                        className={`rounded-2xl px-4 py-3 ${
                          message.isUser
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">
                          {message.content}
                        </p>
                        <span className="text-xs opacity-70 mt-1 block">
                          {new Date(
                            message.timestamp
                          ).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            </CardContent>

            <div className="border-t border-border/50 p-4">
              <div className="flex gap-3 items-end">
                <div className="flex-1">
                  <Input
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Got questions about SDGs? Ask away! 🌍✨"
                    className="resize-none bg-background/50"
                  />
                </div>
                <Button
                  variant={isRecording ? "destructive" : "outline"}
                  size="icon"
                  onClick={toggleRecording}
                  className={isRecording ? "animate-pulse" : ""}
                >
                  <Mic className="h-4 w-4" />
                </Button>
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                  variant="river"
                  size="icon"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <footer className="relative z-10 mt-12">
        <div className="text-center py-4 text-xs text-muted-foreground bg-background/50 border-t border-border">
          © {new Date().getFullYear()} ChachaConnect. All rights reserved.
        </div>
      </footer>
    </div>
  );
};
