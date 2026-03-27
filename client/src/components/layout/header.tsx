import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { LogOut, User, Menu, Landmark, Bell, ChevronDown } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useEffect, useState } from "react";

export function Header() {
  const { user, logoutMutation } = useAuth();
  const [_, setLocation] = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      aria-label="Main Navigation" 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-white/80 backdrop-blur-xl shadow-sm border-b border-white/50" 
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setLocation(user ? `/${user.role}-dashboard` : "/")}
              className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
              data-testid="home-button"
            >
              <div className="icon-gradient-blue text-white h-9 w-9 rounded-xl flex items-center justify-center shadow-sm">
                <Landmark className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="block text-lg font-bold text-foreground leading-tight">HP Overseas Job Portal</span>
                <p className="text-[11px] text-muted-foreground leading-tight">Government of Himachal Pradesh</p>
              </div>
            </button>
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {user ? (
              <>
                <Button variant="ghost" size="icon" className="relative rounded-xl text-muted-foreground hover:text-foreground">
                  <Bell className="h-4.5 w-4.5" />
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gov-red text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    3
                  </span>
                </Button>
                <div className="flex items-center gap-2 ml-2 pl-3 border-l border-border">
                  <Avatar className="h-8 w-8 border border-border">
                    <AvatarFallback className="icon-gradient-blue text-white text-xs font-semibold">
                      {user.username.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-left">
                    <span className="text-sm font-medium text-foreground block leading-tight">{user.username}</span>
                    <span className="text-[10px] text-muted-foreground capitalize leading-tight">{user.role}</span>
                  </div>
                </div>
                <Button 
                  onClick={() => {
                    logoutMutation.mutate();
                    setLocation("/");
                  }}
                  disabled={logoutMutation.isPending}
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-destructive rounded-xl ml-1"
                  data-testid="logout-button"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <Button 
                onClick={() => setLocation("/auth")}
                className="bg-gov-blue text-white hover:bg-gov-dark-blue rounded-xl shadow-sm"
                size="sm"
                data-testid="login-button"
              >
                <User className="mr-2 h-4 w-4" />
                Login / Register
              </Button>
            )}
          </div>

          {/* Mobile Navigation Drawer */}
          <div className="flex md:hidden items-center">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open mobile menu" className="rounded-xl" data-testid="mobile-menu-button">
                  <Menu className="h-5 w-5 text-foreground" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="flex flex-col gap-4 pt-12 bg-background/95 backdrop-blur-xl">
                {user ? (
                  <>
                    <div className="flex items-center gap-3 p-4 glass-subtle rounded-2xl mb-2">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="icon-gradient-blue text-white font-semibold">
                          {user.username.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <span className="text-base font-semibold text-foreground block">{user.username}</span>
                        <span className="text-xs text-muted-foreground capitalize">{user.role}</span>
                      </div>
                    </div>
                    <Button 
                      variant="outline"
                      className="w-full justify-start rounded-xl"
                      onClick={() => setLocation(`/${user.role}-dashboard`)}
                    >
                      Dashboard
                    </Button>
                    <Button 
                      onClick={() => {
                        logoutMutation.mutate();
                        setLocation("/");
                      }}
                      disabled={logoutMutation.isPending}
                      className="w-full mt-auto bg-destructive text-white hover:bg-destructive/90 rounded-xl"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </Button>
                  </>
                ) : (
                  <Button 
                    onClick={() => setLocation("/auth")}
                    className="w-full mt-auto bg-gov-blue text-white hover:bg-gov-dark-blue rounded-xl"
                  >
                    <User className="mr-2 h-4 w-4" />
                    Login / Register
                  </Button>
                )}
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
