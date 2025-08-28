import { SectionCard } from "@/components/SectionCard";
import { BookOpen, MapPin, Music, Car, Droplets } from "lucide-react";

export default function Dashboard() {
  const sections = [
    {
      title: "Livros",
      description: "Indicações de livros cristãos organizados por categorias já que você gosta de ler",
      icon: <BookOpen className="h-8 w-8" />,
      to: "/livros",
      gradient: "bg-gradient-primary"
    },
    {
      title: "Distância",
      description: "Visualize no mapa a distância até a Paraíba - e onde seus pais estão :)",
      icon: <MapPin className="h-8 w-8" />,
      to: "/distancia", 
      gradient: "bg-gradient-secondary"
    },
    {
      title: "Louvores",
      description: "O louvor do dia para acompanhar seu devocional e momentos de adoração",
      icon: <Music className="h-8 w-8" />,
      to: "/louvores",
      gradient: "bg-gradient-warm"
    },
    {
      title: "Fuscas",
      description: "Descubra os fuscas mais bonitos do Brasil com fotos e histórias incríveis",
      icon: <Car className="h-8 w-8" />,
      to: "/fuscas",
      gradient: "bg-gradient-accent"
    },
    {
      title: "Hidratação",
      description: "Acompanhe sua ingestão de água diária. Para não pegar pedra no rim! 💧",
      icon: <Droplets className="h-8 w-8" />,
      to: "/hidratacao",
      gradient: "bg-gradient-primary"
    }
  ];

  return (
    <div className="p-6 space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-foreground mb-2">
          O que veremos hoje?
        </h2>
        <p className="text-muted-foreground text-lg">
          Escolha uma seção para começar seu dia especial
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section) => (
          <SectionCard
            key={section.title}
            title={section.title}
            description={section.description}
            icon={section.icon}
            to={section.to}
            gradient={section.gradient}
          />
        ))}
      </div>
    </div>
  );
}