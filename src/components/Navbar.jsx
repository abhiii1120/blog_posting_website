import {
  PencilLine,
  LayoutDashboard,
  FileText,
  LogOut,
  ChevronDown,
} from "lucide-react";
import React, { useContext, useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { AuthStore } from "../context/AuthContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthStore);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setIsDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#838181]/25 bg-[#f8f8f8] backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-2 cursor-pointer"
        >
          <PencilLine className="text-[#0056a4]" />
          <span className="text-xl font-semibold tracking-tight">InkWell</span>
        </div>

        {user ? (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-[#e8e8e8] transition-colors"
            >
              <div className="h-8 w-8 bg-[#0056a4] rounded-full flex items-center justify-center text-white font-semibold text-sm">
                {user?.name?.charAt(0).toUpperCase() || "U"}
              </div>
              <span className="font-medium text-[#333] hidden sm:inline">
                {user?.name}
              </span>
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                <div className="px-4 py-3 border-b border-gray-200">
                  <p className="font-semibold text-[#333]">{user?.name}</p>
                  <p className="text-sm text-[#666]">{user?.email}</p>
                  <span className="inline-flex items-center px-2 py-0.5 mt-2 rounded-full text-xs font-medium bg-[#0056a4]/10 text-[#0056a4]">
                    {user?.accountType === "author" ? "Author" : "Reader"}
                  </span>
                </div>

                <div className="py-2">
                  {user?.accountType === "author" && (
                    <button
                      onClick={() => {
                        navigate("/dashboard");
                        setIsDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2 text-[#333] hover:bg-gray-100 transition-colors"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      <span>Dashboard</span>
                    </button>
                  )}

  

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Logged Out - Show Login/Register Buttons */
          <nav className="flex items-center gap-2">
            <NavLink
              className="hover:bg-[#008774] hover:text-white px-4 py-2 rounded-md transition-colors"
              to="/login"
            >
              Login
            </NavLink>
            <NavLink
              className="bg-[#0056a4] hover:bg-[#0667c2] text-white px-4 py-2 rounded-md transition-colors"
              to="/register"
            >
              Sign Up
            </NavLink>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;
