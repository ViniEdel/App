import { useState, useEffect } from "react";
import { Plus, Minus, Droplets, Trophy, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function Hidratacao() {
  const [aguaConsumida, setAguaConsumida] = useState(0);
  const metaDiaria = 2000; // 2 litros em ml
  const porcentagem = Math.min((aguaConsumida / metaDiaria) * 100, 100);

  const adicionarAgua = (quantidade: number) => {
    setAguaConsumida(prev => Math.max(0, prev + quantidade));
  };

  const opcoesMl = [200, 300, 500, 750];

  const getMotivationalMessage = () => {
    if (porcentagem === 0) return "Vamos começar! Cada gota conta! 💧";
    if (porcentagem < 25) return "Ótimo começo! Continue assim! 🌟";
    if (porcentagem < 50) return "Você está indo bem! Continue hidratada! 💪";
    if (porcentagem < 75) return "Excelente progresso! Quase chegando lá! 🎯";
    if (porcentagem < 100) return "Você está quase na meta! Último empurrão! 🚀";
    return "Parabéns! Meta alcançada! Você cuidou bem da sua saúde! 🏆";
  };

  const getWaterLevel = () => {
    const level = Math.min(porcentagem, 100);
    return {
      height: `${level}%`,
      background: level < 30 ? 'bg-gradient-to-t from-primary/20 to-primary/10' :
                 level < 60 ? 'bg-gradient-to-t from-primary/40 to-primary/20' :
                 level < 90 ? 'bg-gradient-to-t from-primary to-primary/60' :
                 'bg-gradient-to-t from-secondary to-primary'
    };
  };

  return (
    <div className="p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          💧 Hidratação Diária
        </h1>
        <p className="text-muted-foreground text-lg">
          Para não pegar pedra no rim! 😄
        </p>
      </div>

      {/* Visualização do Copo */}
      <div className="flex justify-center">
        <Card className="p-8 max-w-sm w-full text-center">
          <div className="mb-6">
            <div className="relative mx-auto w-24 h-32 border-4 border-primary rounded-b-2xl rounded-t-lg overflow-hidden bg-muted/20">
              <div 
                className={`absolute bottom-0 left-0 right-0 transition-all duration-700 ease-out ${getWaterLevel().background}`}
                style={{ height: getWaterLevel().height }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Droplets className="h-8 w-8 text-primary/40" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-2xl font-bold text-foreground">
                {aguaConsumida} ml
              </h3>
              <p className="text-muted-foreground">
                de {metaDiaria} ml
              </p>
            </div>

            <Progress value={porcentagem} className="h-3" />
            
            <p className="text-sm font-medium text-primary">
              {Math.round(porcentagem)}% da meta
            </p>
          </div>
        </Card>
      </div>

      {/* Mensagem Motivacional */}
      <Card className="p-6 text-center bg-gradient-primary text-primary-foreground">
        <div className="text-2xl mb-2">
          {porcentagem >= 100 ? "🏆" : "💪"}
        </div>
        <p className="font-medium">{getMotivationalMessage()}</p>
      </Card>

      {/* Botões de Adição */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-center text-foreground">
          Adicionar água consumida:
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {opcoesMl.map((ml) => (
            <Button
              key={ml}
              onClick={() => adicionarAgua(ml)}
              className="h-16 flex flex-col space-y-1"
              variant="outline"
            >
              <Plus className="h-4 w-4" />
              <span className="font-bold">{ml}ml</span>
              <span className="text-xs opacity-70">
                {ml === 200 ? "Copo" : ml === 300 ? "Xícara" : ml === 500 ? "Garrafa" : "Garrafa G"}
              </span>
            </Button>
          ))}
        </div>

        <div className="flex justify-center gap-2">
          <Button
            onClick={() => adicionarAgua(-100)}
            variant="outline"
            size="sm"
            disabled={aguaConsumida === 0}
          >
            <Minus className="h-4 w-4 mr-1" />
            Remover 100ml
          </Button>
          
          <Button
            onClick={() => setAguaConsumida(0)}
            variant="outline"
            size="sm"
            disabled={aguaConsumida === 0}
          >
            Resetar
          </Button>
        </div>
      </div>

      {/* Dicas */}
      <Card className="p-6 bg-muted/50">
        <div className="flex items-center gap-2 mb-3">
          <Target className="h-5 w-5 text-primary" />
          <h3 className="font-semibold text-foreground">Dicas de Hidratação</h3>
        </div>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>• Beba um copo d'água ao acordar</li>
          <li>• Tenha sempre uma garrafinha por perto</li>
          <li>• Adicione limão ou hortelã para variar o sabor</li>
          <li>• Beba água antes, durante e após as refeições</li>
        </ul>
      </Card>
    </div>
  );
}