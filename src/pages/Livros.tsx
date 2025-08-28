import { useState } from "react";
import { Search, Filter, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

const categorias = ["Todos", "Devocional", "Teologia", "Autoajuda", "Biografia"];

const livros = [
  {
    id: 1,
    titulo: "Quero conhecer Jesus",
    autor: "Alessandro Vilas Boas",
    categoria: "Teologia",
    capa: "📖",
    avaliacao: 5,
    descricao: "Alessandro Vilas Boas canta bem e deve escrever bem também. Lê e me fala!"
  },
  {
    id: 2,
    titulo: "A Cultura do jejum",
    autor: "Luciano Subirá",
    categoria: "AutoAjuda",
    capa: "✝️",
    avaliacao: 5,
    descricao: "Já leu esse? Se já leu, lê novamente"
  },
  {
    id: 3,
    titulo: "Uma vida com propósito",
    autor: "Rick Warren",
    categoria: "Devocional",
    capa: "🕊️",
    avaliacao: 5,
    descricao: "Eu já li esse, é muito bom! Tá com a Luiza tem dois anos e ela não me devolve"
  },
  {
    id: 4,
    titulo: "Mulheres enraizadas",
    autor: "Viviane Martinello",
    categoria: "Teologia",
    capa: "🌸",
    avaliacao: 5,
    descricao: "Nunca ouvi falar, mas é pra mulher e você é mulher. Leia!"
  }, 
  {
    id: 5,
    titulo: "Campo de batalha da mente",
    autor: "Joyce Meyer",
    categoria: "AutoAjuda",
    capa: "♟️",
    avaliacao: 5,
    descricao: "Tem a foto de um xadrez na capa."
  },
  {
    id: 6,
    titulo: "Bom dia, Espírito Santos",
    autor: "Benny Hinn",
    categoria: "Teologia",
    capa: "☀️",
    avaliacao: 5,
    descricao: "Esse é famoso, minha mãe ama!"
  },
  {
    id: 7,
    titulo: "Kriptonita",
    autor: "John Bevere",
    categoria: "AutoAjuda",
    capa: "💎",
    avaliacao: 5,
    descricao: "Vi no TikTok e quero comprar. Fica de indicação pra você também"
  },
  {
    id: 8,
    titulo: "O Peregrino",
    autor: "Alessand...(Brincadeira) John Bunyan",
    categoria: "Não sei",
    capa: "🚶",
    avaliacao: 5,
    descricao: "Nome da música do Alê e é sobre evangelismo"
  },
  {
    id: 9,
    titulo: "Como se tornar um cristão inútil",
    autor: "Rodrigo Bibo",
    categoria: "Teologia",
    capa: "🤔",
    avaliacao: 5,
    descricao: "To afim de ler esse e agora você também está"
  },
  {
    id: 10,
    titulo: "Biblía Sagrada",
    autor: "Uma rapaziada aí",
    categoria: "Teologia",
    capa: "📜",
    avaliacao: 5,
    descricao: "Tem umas histórias bem bacanas. Recomendo"
  }
];


export default function Livros() {
  const [filtroCategoria, setFiltroCategoria] = useState("Todos");
  const [busca, setBusca] = useState("");

  const livrosFiltrados = livros.filter(livro => {
    const correspondeCategoria = filtroCategoria === "Todos" || livro.categoria === filtroCategoria;
    const correspondeBusca = livro.titulo.toLowerCase().includes(busca.toLowerCase()) ||
                           livro.autor.toLowerCase().includes(busca.toLowerCase());
    return correspondeCategoria && correspondeBusca;
  });

  return (
    <div className="p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          📚 Biblioteca Cristã
        </h1>
        <p className="text-muted-foreground">
          Descubra livros que nutrem sua fé e transformam o coração
        </p>
      </div>

      {/* Filtros */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Buscar por título ou autor..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categorias.map((categoria) => (
            <Button
              key={categoria}
              variant={filtroCategoria === categoria ? "default" : "outline"}
              size="sm"
              onClick={() => setFiltroCategoria(categoria)}
              className="rounded-full"
            >
              <Filter className="h-3 w-3 mr-1" />
              {categoria}
            </Button>
          ))}
        </div>
      </div>

      {/* Lista de Livros */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {livrosFiltrados.map((livro) => (
          <Card key={livro.id} className="p-6 hover:shadow-floating transition-all duration-300">
            <div className="text-center mb-4">
              <div className="text-6xl mb-3">{livro.capa}</div>
              <h3 className="font-bold text-lg text-foreground">{livro.titulo}</h3>
              <p className="text-muted-foreground text-sm">por {livro.autor}</p>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium">
                  {livro.categoria}
                </span>
                <div className="flex items-center gap-1">
                  {[...Array(livro.avaliacao)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-tertiary text-tertiary" />
                  ))}
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground leading-relaxed">
                {livro.descricao}
              </p>
              
              <Button size="sm" className="w-full mt-4">
                <Heart className="h-4 w-4 mr-2" />
                Adicionar aos Favoritos
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {livrosFiltrados.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📖</div>
          <p className="text-muted-foreground">Nenhum livro encontrado com esses filtros.</p>
        </div>
      )}
    </div>
  );
}