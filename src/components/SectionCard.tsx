import { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface SectionCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  to: string;
  gradient: string;
}

export function SectionCard({ title, description, icon, to, gradient }: SectionCardProps) {
  return (
    <Link to={to} className="group block">
      <div className={`
        ${gradient} p-6 rounded-2xl text-white shadow-card
        transition-all duration-300 hover:shadow-floating hover:scale-105
        group-hover:-translate-y-1
      `}>
        <div className="flex items-center justify-between mb-4">
          <div className="text-3xl">
            {icon}
          </div>
          <ArrowRight className="h-5 w-5 opacity-70 group-hover:opacity-100 transition-opacity" />
        </div>
        
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-white/90 text-sm leading-relaxed">{description}</p>
      </div>
    </Link>
  );
}