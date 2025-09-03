// Import necessary hooks and components
import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "@/context/auth-context";

// Import UI components from shadcn/ui
import { Button } from "../ui/button";

// *** THIS IS THE CORRECTED IMPORT PATH ***
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Import icons from lucide-react
import { GraduationCap, Menu, X, BookMarked, User } from "lucide-react";

function StudentViewCommonHeader() {
  const navigate = useNavigate();
  const location = useLocation(); // Hook to get the current page path
  const { auth, resetCredentials } = useContext(AuthContext);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Get user initials for Avatar fallback
  const userInitials = auth?.user?.name
    ? auth.user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "ST";

  function handleLogout() {
    resetCredentials();
    sessionStorage.clear();
  }

  // Helper function to create navigation links, avoiding code repetition
  const navLinks = [
    { href: "/courses", label: "Explore Courses" },
    { href: "/student-courses", label: "My Courses" },
  ];

  return (
    <>
      <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto flex h-20 items-center justify-between p-4">
          
          <Link to="/home" className="flex items-center gap-2 group">
            <GraduationCap className="h-8 w-8 text-blue-600 group-hover:animate-pulse" />
            <span className="font-extrabold text-xl text-gray-800 tracking-tight">
              COURSE HUB
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-md font-medium transition-colors ${
                  location.pathname.includes(link.href)
                    ? "text-blue-600 font-semibold"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="cursor-pointer h-10 w-10">
                    <AvatarImage src={auth?.user?.avatarUrl} alt={auth?.user?.name} />
                    <AvatarFallback className="bg-blue-500 text-white font-bold">
                      {userInitials}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate("/student-profile")} className="cursor-pointer">
                     <User className="mr-2 h-4 w-4" />
                     <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/student-courses")} className="cursor-pointer">
                    <BookMarked className="mr-2 h-4 w-4" />
                    <span>My Courses</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <Button onClick={handleLogout} className="w-full mt-2 bg-sky-800">
                    Sign Out
                  </Button>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-white shadow-lg pb-4">
            <nav className="flex flex-col items-center gap-4 p-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-lg font-medium w-full text-center py-2 rounded-md ${
                    location.pathname.includes(link.href)
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
               <Button onClick={handleLogout} variant="destructive" className="w-full mt-4">
                  Sign Out
                </Button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

export default StudentViewCommonHeader;