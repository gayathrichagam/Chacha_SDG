import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Moon, Sun, LogOut, User } from "lucide-react";
import logo from "@/assets/chacha_face.png";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Avatar } from "@/components/ui/avatar";

interface NavbarProps {
  isLoggedIn: boolean;
  userName: string;
  onLogout: () => void;
  onLoginClick: () => void;
}

export const Navbar = ({ isLoggedIn, userName, onLogout, onLoginClick }: NavbarProps) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const navigate = useNavigate();

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  const handleGoalSelect = (goal: string) => {
    sessionStorage.setItem("selectedGoal", goal);
    navigate("/chat");
  };

  const handleAvatarClick = () => {
    if (!isLoggedIn) {
      onLoginClick(); // Trigger login modal
    }
  };

  const goalItemClass =
    "text-sm text-black bg-white focus:bg-gradient-to-r focus:from-green-400 focus:to-blue-400 focus:text-white hover:bg-gradient-to-r hover:from-green-400 hover:to-blue-400 hover:text-white";

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border shadow-gentle">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center space-x-2">
          <div className="p-[2px] rounded-full bg-gradient-river">
            <div className="bg-white rounded-full w-8 h-8 flex items-center justify-center">
              <img src={logo} alt="logo" className="w-6 h-6 object-contain" />
            </div>
          </div>
          <span className="font-bold text-xl bg-gradient-river bg-clip-text text-transparent">
            ChachaConnect
          </span>
        </NavLink>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors hover:text-primary ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors hover:text-primary ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`
            }
          >
            About
          </NavLink>

          {/* Ask Chacha Dropdown */}
          <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <NavLink to="/chat">
          {({ isActive }) => (
            <div
              className={`inline-block p-[2px] rounded-lg transition-all duration-300 ${
                isActive ? 'bg-gradient-river' : 'text-bg-gradient-river hover:bg-gradient-river'
              }`}
            >
              <span className="block px-3 py-1 text-sm font-medium rounded-md bg-background/80 text-muted-foreground cursor-pointer">
                Ask Chacha
              </span>
            </div>
          )}
        </NavLink>
      </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-[240px]">
            <DropdownMenuItem
              onClick={() => handleGoalSelect("sdg_2")}
              className="text-sm p-2 font-medium text-muted-foreground bg-muted hover:bg-gradient-river hover:text-white focus:outline-none transition-colors duration-300"
            >
              🍚 Zero Hunger
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleGoalSelect("sdg_6")}
              className="text-sm p-2 font-medium text-muted-foreground bg-muted hover:bg-gradient-river hover:text-white focus:outline-none transition-colors duration-300"
            >
              💧 Clean Water & Sanitation
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleGoalSelect("sdg_7")}
              className="text-sm p-2 font-medium text-muted-foreground bg-muted hover:bg-gradient-river hover:text-white focus:outline-none transition-colors duration-300"
            >
              🔆 Affordable & Clean Energy
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleGoalSelect("sdg_11")}
              className="text-sm p-2 font-medium text-muted-foreground bg-muted hover:bg-gradient-river hover:text-white focus:outline-none transition-colors duration-300"
            >
              🏙 Sustainable Cities & Communities
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleGoalSelect("sdg_12")}
              className="text-sm p-2 font-medium text-muted-foreground bg-muted hover:bg-gradient-river hover:text-white focus:outline-none transition-colors duration-300"    
            >
              ♻ Responsible Consumption & Production
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleGoalSelect("sdg_13")}
              className="text-sm p-2 font-medium text-muted-foreground bg-muted hover:bg-gradient-river hover:text-white focus:outline-none transition-colors duration-300"    
            >
              🌍 Climate Action
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleGoalSelect("sdg_15")}
              className="text-sm p-2 font-medium text-muted-foreground bg-muted hover:bg-gradient-river hover:text-white focus:outline-none transition-colors duration-300"
            >
              🌳 Life on Land
            </DropdownMenuItem>
          </DropdownMenuContent>
          </DropdownMenu>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors hover:text-primary ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`
            }
          >
            Contact
          </NavLink>
        </div>

        {/* Right side actions */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="hover:bg-primary/10"
          >
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleAvatarClick}
                className="hover:bg-primary/10 flex items-center justify-center p-0"
              >
                {isLoggedIn ? (
                  <Avatar className="w-9 h-9 flex items-center justify-center bg-gradient-river text-white uppercase">
                    {userName?.charAt(0)?.toUpperCase() || "U"}
                  </Avatar>
                ) : (
                  <Avatar className="w-9 h-9 flex items-center justify-center">
                    <User className="h-5 w-5 flex text-muted-foreground" />
                  </Avatar>
                )}
              </Button>
            </DropdownMenuTrigger>

            {isLoggedIn && (
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={onLogout}
                  className="cursor-pointer text-sm font-medium bg-muted text-muted-foreground hover:bg-muted focus:bg-muted hover:text-primary focus:text-primary"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            )}
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;