import { useRole } from "@/hooks/use-role";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LogOut } from "lucide-react";

export function Header() {
  const { role, setRole } = useRole();

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setRole("landing")}
              className="flex items-center space-x-4 hover:opacity-80 transition-opacity"
              data-testid="home-button"
            >
              <img 
                src="https://images.unsplash.com/photo-1589802829985-817e51171b92?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&h=50" 
                alt="HP Government Logo" 
                className="h-10 w-10 rounded"
              />
              <div>
                <h1 className="text-xl font-semibold text-gov-dark-blue">HP Overseas Job Portal</h1>
                <p className="text-xs text-gray-600">Government of Himachal Pradesh</p>
              </div>
            </button>
          </div>
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2">
              <span className="text-sm text-gray-600">Role:</span>
              <Select value={role} onValueChange={(value) => setRole(value as any)} data-testid="role-selector">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="landing">Select Role</SelectItem>
                  <SelectItem value="candidate">Candidate</SelectItem>
                  <SelectItem value="agent">Recruitment Agent</SelectItem>
                  <SelectItem value="employer">Overseas Employer</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button 
              className="bg-gov-blue text-white hover:bg-gov-dark-blue"
              data-testid="logout-button"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
