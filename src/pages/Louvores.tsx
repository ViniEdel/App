import { useState, useEffect } from "react";
import { Play, Pause, Heart, Share, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const louvores = [
  {
    id: 1,
    titulo: "A Mensagem da Cruz",
    artista: "Harpa Cristã",
    categoria: "Adoração",
    letra: `Rude cruz se erigiu
Dela o dia fugiu
Como emblema de vergonha e dor
Mas contemplo essa cruz
Porque nela Jesus
Deu a vida por mim, pecador

Sim, eu amo a mensagem da cruz
Até morrer eu a vou proclamar
Levarei eu também minha cruz
Até por uma coroa trocar

Desde a glória dos céus
O Cordeiro de Deus
Ao calvário humilhante baixou
Essa cruz tem pra mim
Atrativos sem fim
Porque nela Jesus me salvou

Sim, eu amo a mensagem da cruz
Até morrer eu a vou proclamar
Levarei eu também minha cruz
Até por uma coroa trocar

Nesta cruz padeceu
E por mim já morreu
Meu Jesus, para dar-me perdão
Eu me alegro na cruz
Dela vem graça e luz
Para minha santificação

Sim, eu amo a mensagem da cruz
Até morrer eu a vou proclamar
Levarei eu também minha cruz
Até por uma coroa trocar

Eu aqui com Jesus
A vergonha da cruz
Quero sempre levar e sofrer
Cristo vem me buscar
E com Ele, no lar
Uma parte da glória hei de ter

Sim, eu amo a mensagem da cruz
Até morrer eu a vou proclamar
Levarei eu também minha cruz
Até por uma coroa trocar`,
    emoji: "🙌",
    versiculoChave: "Grandes são as obras do SENHOR - Salmos 111:2"
  },
  {
    id: 2,
    titulo: "Em Fervente Oração",
    artista: "Harpa Cristã",
    categoria: "Orar é bom",
    letra: `Em fervente oração, vem o teu coração
Na presença de Deus derramar
Mas só podes fruir o que estás a pedir
Quando tudo deixares no altar

Quando tudo perante o Senhor estiver
E todo o teu ser Ele controlar
Só então hás de ver que o Senhor tem poder
Quando tudo deixares no altar

Maravilhas de amor te fará o Senhor
Atendendo à oração que aceitar
Seu imenso poder te virá socorrer
Quando tudo deixares no altar

Quando tudo perante o Senhor estiver
E todo o teu ser Ele controlar
Só então hás de ver que o Senhor tem poder
Quando tudo deixares no altar

Se orares, porém, sem o teu coração
Ter a paz que o Senhor pode dar
Foi por Deus não sentir que tua alma se abriu
Tudo, tudo, deixando no altar

Quando tudo perante o Senhor estiver
E todo o teu ser Ele controlar
Só então hás de ver que o Senhor tem poder
Quando tudo deixares no altar`,
    emoji: "❤️",
    versiculoChave: "Certamente que a bondade e a misericórdia me seguirão - Salmos 23:6"
  },
  {
    id: 3,
    titulo: "Não só onde molham meus pés",
    artista: "IBM",
    categoria: "Molhada",
    letra: `Não só onde molham meus pés


    PERDI A LETRA
    `,
    emoji: "🌳",
    versiculoChave: "Porque o Filho do homem veio buscar e salvar o que se havia perdido - Lucas 19:10"
  }
];

export default function Louvores() {
  const [louvorDoDia, setLouvorDoDia] = useState(louvores[0]);
  const [tocando, setTocando] = useState(false);
  const [curtido, setCurtido] = useState(false);

  useEffect(() => {
    // Seleciona um louvor baseado no dia do ano para variar
    const hoje = new Date();
    const diaDoAno = Math.floor((hoje.getTime() - new Date(hoje.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
    const indice = diaDoAno % louvores.length;
    setLouvorDoDia(louvores[indice]);
  }, []);

  const toggleTocar = () => {
    setTocando(!tocando);
  };

  const toggleCurtir = () => {
    setCurtido(!curtido);
  };

  const compartilhar = () => {
    if (navigator.share) {
      navigator.share({
        title: `Louvor do dia: ${louvorDoDia.titulo}`,
        text: `Hoje o louvor é "${louvorDoDia.titulo}" de ${louvorDoDia.artista}. ${louvorDoDia.versiculoChave}`,
      });
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          🎵 Louvor do Dia
        </h1>
        <p className="text-muted-foreground">
          Uma canção especial para acompanhar seu devocional
        </p>
      </div>

      {/* Louvor Principal */}
      <Card className="p-8 text-center bg-gradient-warm text-white">
        <div className="mb-6">
          <div className="text-6xl mb-4">{louvorDoDia.emoji}</div>
          <h2 className="text-2xl font-bold mb-2">{louvorDoDia.titulo}</h2>
          <p className="text-white/90 text-lg">por {louvorDoDia.artista}</p>
          <span className="inline-block bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium mt-2">
            {louvorDoDia.categoria}
          </span>
        </div>

        {/* Controles */}
        <div className="flex justify-center gap-4 mb-6">
          <Button
            onClick={toggleTocar}
            size="lg"
            className="bg-white/20 hover:bg-white/30 text-white border-white/30"
          >
            {tocando ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
          </Button>
          
          <Button
            onClick={toggleCurtir}
            size="lg"
            variant="outline"
            className={`border-white/30 ${curtido ? 'bg-white/20 text-white' : 'text-white hover:bg-white/10'}`}
          >
            <Heart className={`h-5 w-5 ${curtido ? 'fill-current' : ''}`} />
          </Button>
          
          <Button
            onClick={compartilhar}
            size="lg"
            variant="outline"
            className="border-white/30 text-white hover:bg-white/10"
          >
            <Share className="h-5 w-5" />
          </Button>
        </div>

        {tocando && (
          <div className="bg-white/10 rounded-lg p-4 mb-4">
            <p className="text-sm text-white/80 mb-2">🎵 Tocando agora...</p>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div className="bg-white h-2 rounded-full w-1/3 animate-pulse"></div>
            </div>
          </div>
        )}
      </Card>

      {/* Versículo Chave */}
      <Card className="p-6 border-l-4 border-l-primary bg-primary/5">
        <div className="flex items-start gap-3">
          <div className="text-2xl">📖</div>
          <div>
            <h3 className="font-semibold text-foreground mb-2">Versículo do Dia</h3>
            <p className="text-muted-foreground italic">"{louvorDoDia.versiculoChave}"</p>
          </div>
        </div>
      </Card>

      {/* Letra */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Music className="h-5 w-5 text-primary" />
          <h3 className="font-semibold text-foreground">Letra</h3>
        </div>
        <div className="whitespace-pre-line text-muted-foreground leading-relaxed">
          {louvorDoDia.letra}
        </div>
      </Card>

      {/* Reflexão */}
      <Card className="p-6 bg-muted/50">
        <h3 className="font-semibold text-foreground mb-3">💭 Momento de Reflexão</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Reserve alguns minutos para meditar nesta canção. Deixe que a melodia e as palavras 
          toquem seu coração e fortaleçam sua fé. Deus tem uma palavra especial para você hoje 
          através deste louvor.
        </p>
      </Card>

      {/* Outros Louvores */}
      <div>
        <h3 className="font-semibold text-foreground mb-4">Outros louvores disponíveis:</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {louvores.filter(l => l.id !== louvorDoDia.id).map((louvor) => (
            <Card key={louvor.id} className="p-4 hover:shadow-card transition-all duration-300 cursor-pointer"
                  onClick={() => setLouvorDoDia(louvor)}>
              <div className="flex items-center gap-3">
                <div className="text-2xl">{louvor.emoji}</div>
                <div>
                  <h4 className="font-medium text-foreground">{louvor.titulo}</h4>
                  <p className="text-sm text-muted-foreground">{louvor.artista}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}