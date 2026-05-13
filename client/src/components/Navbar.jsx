import React, { useState } from "react";
import { GraduationCap, LogOut, Menu, X } from "lucide-react";
import Button from "./ui/Button";
import Badge from "./ui/Badge";
import ThemeToggle from "./ui/ThemeToggle";

function Navbar({ user, logout }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getUserInitials = () => {
    return user.username.slice(0, 2).toUpperCase();
  };

  const getRoleVariant = (role) => {
    switch (role) {
      case 'admin':
        return 'error';
      case 'student':
        return 'success';
      default:
        return 'primary';
    }
  };

  return (
    <>
      <nav className="navbar">
        {/* Left side - Logo and Title */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-gradient-primary rounded-lg">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Result Portal
            </h1>
            <p className="text-xs text-slate-500">
              Academic Management System
            </p>
          </div>
        </div>

        {/* Desktop - Right side */}
        <div className="hidden md:flex items-center gap-4">
          {/* Theme Toggle */}
          <ThemeToggle />
          
          {/* User Info */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium text-slate-900 dark:text-dark-900">
                {user.username}
              </p>
              <Badge variant={getRoleVariant(user.role)}>
                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
              </Badge>
            </div>
            
            {/* User Avatar */}
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-medium shadow-sm">
                {getUserInitials()}
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-success-500 rounded-full border-2 border-white"></div>
            </div>
          </div>

          {/* Logout Button */}
          <Button
            variant="ghost"
            onClick={logout}
            className="flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden lg:inline">Logout</span>
          </Button>
        </div>

        {/* Mobile - Menu Button */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-dark-100 border-b border-slate-200 dark:border-dark-300 px-4 py-3 animate-slide-down">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-medium">
                {getUserInitials()}
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-dark-900">
                  {user.username}
                </p>
                <Badge variant={getRoleVariant(user.role)}>
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </Badge>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-dark-300">
            <ThemeToggle />
            <Button
              variant="ghost"
              onClick={logout}
              className="flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
