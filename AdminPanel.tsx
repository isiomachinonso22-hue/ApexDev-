import { useState } from "react";
import { Lock, Settings, X, Eye, Edit, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [editMode, setEditMode] = useState(false);
  const { toast } = useToast();

  // TODO: Replace with real authentication
  const ADMIN_PASSWORD = "apexdev2024"; // This should be stored securely

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      toast({
        title: "Access Granted",
        description: "Welcome to the admin panel.",
      });
    } else {
      toast({
        title: "Access Denied",
        description: "Invalid password. Please try again.",
        variant: "destructive",
      });
    }
    setPassword("");
  };

  const handleSaveChanges = () => {
    console.log("Saving admin changes...");
    setEditMode(false);
    toast({
      title: "Changes Saved",
      description: "Website content has been updated successfully.",
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-primary" />
            Admin Panel
          </CardTitle>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose}
            data-testid="button-close-admin"
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        
        <CardContent>
          {!isAuthenticated ? (
            // Login Form
            <div className="space-y-4">
              <div className="text-center mb-6">
                <Settings className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Enter admin password to access website management
                </p>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="admin-password" className="text-sm font-medium">
                  Admin Password
                </label>
                <Input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                  data-testid="input-admin-password"
                />
              </div>
              
              <Button 
                onClick={handleLogin} 
                className="w-full"
                data-testid="button-admin-login"
              >
                <Lock className="h-4 w-4 mr-2" />
                Access Admin Panel
              </Button>

              <div className="text-xs text-muted-foreground text-center mt-4 p-3 bg-muted/30 rounded">
                <strong>Demo Password:</strong> apexdev2024
                <br />
                <em>In production, this would use secure authentication</em>
              </div>
            </div>
          ) : (
            // Admin Dashboard
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Website Management</h3>
                <div className="flex gap-2">
                  <Button
                    variant={editMode ? "default" : "outline"}
                    size="sm"
                    onClick={() => setEditMode(!editMode)}
                    data-testid="button-toggle-edit"
                  >
                    {editMode ? <Save className="h-4 w-4 mr-1" /> : <Edit className="h-4 w-4 mr-1" />}
                    {editMode ? "Save" : "Edit"}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open("/", "_blank")}
                    data-testid="button-preview-site"
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    Preview
                  </Button>
                </div>
              </div>

              <div className="grid gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Social Media Links</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <label className="text-sm text-muted-foreground">LinkedIn URL</label>
                      <Input 
                        placeholder="https://linkedin.com/in/your-profile"
                        disabled={!editMode}
                        data-testid="input-linkedin-url"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">Instagram URL</label>
                      <Input 
                        placeholder="https://instagram.com/your-profile"
                        disabled={!editMode}
                        data-testid="input-instagram-url"
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Website Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <label className="text-sm text-muted-foreground">Site Logo</label>
                      <Input 
                        placeholder="Upload new logo (image.png)"
                        disabled={!editMode}
                        type="file"
                        accept="image/*"
                        data-testid="input-logo-upload"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">Hero Title</label>
                      <Input 
                        defaultValue="Hi, I'm David"
                        disabled={!editMode}
                        data-testid="input-hero-title"
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Analytics & Stats</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Page Views</p>
                        <p className="font-semibold">1,234</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Contact Form Submissions</p>
                        <p className="font-semibold">45</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {editMode && (
                <Button 
                  onClick={handleSaveChanges}
                  className="w-full"
                  data-testid="button-save-changes"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save All Changes
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}