import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import { MoodSelector } from "./MoodSelector";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function AppHeader() {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const updateGreeting = () => {
      const now = new Date();
      const hour = now.getHours();
      
      if (hour >= 5 && hour < 12) {
        setGreeting("Bom dia");
      } else if (hour >= 12 && hour < 18) {
        setGreeting("Boa tarde");
      } else {
        setGreeting("Boa noite");
      }
    };

    updateGreeting();
    const interval = setInterval(updateGreeting, 60000); // Atualiza a cada minuto

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-gradient-primary text-primary-foreground p-6 rounded-b-3xl shadow-floating">
      <div className="flex items-center justify-between mb-4">
        <SidebarTrigger className="text-primary-foreground hover:bg-white/20 rounded-lg p-2">
          <Menu className="h-6 w-6" />
        </SidebarTrigger>
        
        <div className="text-right">
          <div className="text-sm opacity-90">
            {new Date().toLocaleDateString('pt-BR', { 
              weekday: 'long', 
              day: 'numeric', 
              month: 'long' 
            })}
          </div>
        </div>
      </div>

      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold mb-2">
          {greeting}, Bianca! ✨
        </h1>
        <p className="text-lg opacity-90 mb-4">
          Como você está hoje?
        </p>
        
        <div className="flex justify-center">
          <MoodSelector />
        </div>
      </div>
    </header>
  );
}