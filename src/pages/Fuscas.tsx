import { useState } from "react";
import { Heart, MapPin, Calendar, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const fuscas = [
  {
    id: 1,
    modelo: "Fusca 1300",
    ano: 1975,
    cor: "Azul Oceano",
    local: "São Paulo, SP",
    historia: "Este fusca azul pertenceu a uma família por 3 gerações. Completamente restaurado em 2020, mantém toda a originalidade e charme dos anos 70.",
    foto: "/images/Fusca1300.png",
    curtidas: 124,
    categoria: "Clássico"
  },
  {
    id: 2,
    modelo: "Fusca 1600",
    ano: 1982,
    cor: "Vermelho Cereja",
    local: "Rio de Janeiro, RJ",
    historia: "Conhecido como 'Fuscão', este modelo 1600 foi o último da linha no Brasil. Possui motor refrigerado a ar e é uma verdadeira relíquia sobre rodas.",
    foto: "/images/Fusca1600.png",
    curtidas: 89,
    categoria: "Esportivo"
  },
  {
    id: 3,
    modelo: "Fusca Conversível",
    ano: 1979,
    cor: "Amarelo Bahia",
    local: "Salvador, BA",
    historia: "Um raro fusca conversível amarelo que brilha sob o sol da Bahia. Participou de diversos encontros de carros antigos e é paixão à primeira vista.",
    foto: "/images/FuscaConversivel.png",
    curtidas: 156,
    categoria: "Raro"
  },
  {
    id: 4,
    modelo: "Fusca Itamar",
    ano: 1993,
    cor: "Branco Lotus",
    local: "Minas Gerais, MG",
    historia: "O último fusca produzido no Brasil. Este Itamar branco representa o fim de uma era e o início de uma lenda que nunca será esquecida.",
    foto: "/images/FuscaItamar.png",
    curtidas: 98,
    categoria: "Histórico"
  },
  {
    id: 5,
    modelo: "Fusca Customizado",
    ano: 1970,
    cor: "Verde Metalizado",
    local: "Brasília, DF",
    historia: "Um fusca 70 completamente customizado com rodas especiais, suspensão rebaixada e pintura metalizada. Mistura tradição com modernidade.",
    foto: "/images/FuscaCustomizado.png",
    curtidas: 203,
    categoria: "Custom"
  },
  {
    id: 6,
    modelo: "Fusca Baja",
    ano: 1968,
    cor: "Laranja Sunset",
    local: "Ceará, CE",
    historia: "Transformado em Baja para aventuras off-road. Com suspensão elevada e pneus especiais, este fusca conquistou dunas e corações pelo Nordeste.",
    foto: "/images/FuscaBajaa.png",
    curtidas: 167,
    categoria: "Off-road"
  }
];

const categorias = ["Todos", "Clássico", "Esportivo", "Raro", "Histórico", "Custom", "Off-road"];

export default function Fuscas() {
  const [filtroCategoria, setFiltroCategoria] = useState("Todos");
  const [curtidos, setCurtidos] = useState<number[]>([]);

  const toggleCurtir = (id: number) => {
    setCurtidos(prev => 
      prev.includes(id) 
        ? prev.filter(fusca => fusca !== id)
        : [...prev, id]
    );
  };

  const fuscasFiltrados = fuscas.filter(fusca => 
    filtroCategoria === "Todos" || fusca.categoria === filtroCategoria
  );

  const getCoresBadge = (categoria: string) => {
    const cores = {
      "Clássico": "bg-primary/10 text-primary",
      "Esportivo": "bg-destructive/10 text-destructive", 
      "Raro": "bg-tertiary/10 text-tertiary",
      "Histórico": "bg-accent/10 text-accent",
      "Custom": "bg-secondary/10 text-secondary",
      "Off-road": "bg-muted-foreground/10 text-muted-foreground"
    };
    return cores[categoria as keyof typeof cores] || "bg-muted/10 text-muted-foreground";
  };

  return (
    <div className="p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          🚗 Fuscas Lindos do Brasil
        </h1>
        <p className="text-muted-foreground">
          Descubra os fuscas mais bonitos e suas histórias incríveis
        </p>
      </div>

      {/* Filtros por Categoria */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categorias.map((categoria) => (
          <Button
            key={categoria}
            variant={filtroCategoria === categoria ? "default" : "outline"}
            size="sm"
            onClick={() => setFiltroCategoria(categoria)}
            className="rounded-full"
          >
            {categoria}
          </Button>
        ))}
      </div>

      {/* Grid de Fuscas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {fuscasFiltrados.map((fusca) => (
          <Card key={fusca.id} className="p-6 hover:shadow-floating transition-all duration-300 group">
            <div className="text-center mb-4">
              <div className="mb-3 group-hover:scale-105 transition-transform duration-300">
                {fusca.foto.startsWith("/") ? (
                  <img
                    src={fusca.foto}
                    alt={fusca.modelo}
                    className="w-full h-120 object-cover rounded-xl shadow-md"
                  />
                ) : (
                  <div className="text-6xl">{fusca.foto}</div>
                )}
              </div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-lg text-foreground">{fusca.modelo}</h3>
                <Badge className={getCoresBadge(fusca.categoria)}>
                  {fusca.categoria}
                </Badge>
              </div>
              <p className="text-muted-foreground text-sm">
                {fusca.cor} • {fusca.ano}
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{fusca.local}</span>
                <Calendar className="h-4 w-4 ml-2" />
                <span>{fusca.ano}</span>
              </div>
              
              <p className="text-sm text-muted-foreground leading-relaxed">
                {fusca.historia}
              </p>
              
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Heart className="h-4 w-4" />
                  <span>{fusca.curtidas + (curtidos.includes(fusca.id) ? 1 : 0)} curtidas</span>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => toggleCurtir(fusca.id)}
                    className={`transition-all duration-300 ${
                      curtidos.includes(fusca.id) 
                        ? 'bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/20' 
                        : 'hover:bg-muted'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${curtidos.includes(fusca.id) ? 'fill-current' : ''}`} />
                  </Button>
                  
                  <Button size="sm" variant="outline">
                    <Camera className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {fuscasFiltrados.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🚗</div>
          <p className="text-muted-foreground">
            Nenhum fusca encontrado nesta categoria.
          </p>
        </div>
      )}

      {/* Curiosidade sobre Fuscas */}
      <Card className="p-6 bg-gradient-secondary text-secondary-foreground">
        <div className="text-center">
          <h3 className="text-xl font-bold mb-3">💡 Você Sabia?</h3>
          <p className="leading-relaxed">
            O Fusca foi produzido no Brasil de 1959 a 1996, totalizando mais de 3 milhões de unidades. 
            Foi o carro mais vendido do país durante décadas e ainda hoje desperta paixão nos brasileiros. 
            Seu design atemporal e simplicidade mecânica fizeram dele um ícone da mobilidade nacional!
          </p>
        </div>
      </Card>
    </div>
  );
}