import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Sidebar } from "./modules";

export function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleOpenSidebar = () => {
    setIsSidebarOpen(true);
  };

  const handleCloseSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <>
      <div className="flex items-center justify-center min-h-screen">
        <Button variant="primary" onClick={handleOpenSidebar}>
          Open Sidebar
        </Button>
      </div>
      {isSidebarOpen && <Sidebar onClose={handleCloseSidebar} />}
    </>
  );
}

export default App;
