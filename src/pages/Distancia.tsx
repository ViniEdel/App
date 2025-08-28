import { useState, useEffect, useMemo } from "react";
import { MapPin, Navigation, Clock, Route } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Mapa (react-leaflet)
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Corrige ícones do Leaflet em bundlers (Vite/Next/etc.)
const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Helper para ajustar o mapa aos pontos
function FitBounds({ points }: { points: [number, number][] }) {
  const map = useMap();
  useEffect(() => {
    if (points.length === 1) {
      map.setView(points[0], 12);
    } else if (points.length > 1) {
      const bounds = L.latLngBounds(points.map((p) => L.latLng(p[0], p[1])));
      map.fitBounds(bounds, { padding: [40, 40] });
    }
  }, [map, points]);
  return null;
}

export default function Distancia() {
  const [localizacaoAtual, setLocalizacaoAtual] = useState<string>("Carregando...");
  const [coordsAtual, setCoordsAtual] = useState<{ lat: number; lng: number } | null>(null);
  const [permissaoNegada, setPermissaoNegada] = useState(false);

  const destino = {
    nome: "João Pessoa, Paraíba - Brasil",
    coordenadas: { lat: -7.1195, lng: -34.8450 },
    pontosTuristicos: [
      "Centro Histórico",
      "Praia de Tambaú",
      "Mercado de Artesanato",
      "Estação Cabo Branco",
    ],
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCoordsAtual({ lat: latitude, lng: longitude });
          setLocalizacaoAtual(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
        },
        () => {
          setPermissaoNegada(true);
          setLocalizacaoAtual("Localização não disponível");
          setCoordsAtual(null);
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      setLocalizacaoAtual("Geolocalização não suportada");
    }
  }, []);

  const abrirGoogleMaps = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${destino.coordenadas.lat},${destino.coordenadas.lng}&travelmode=driving`;
    window.open(url, "_blank");
  };

  const abrirWaze = () => {
    const url = `https://waze.com/ul?ll=${destino.coordenadas.lat},${destino.coordenadas.lng}&navigate=yes`;
    window.open(url, "_blank");
  };

  const pontosMapa = useMemo<[number, number][]>(() => {
    const arr: [number, number][] = [[destino.coordenadas.lat, destino.coordenadas.lng]];
    if (coordsAtual) arr.push([coordsAtual.lat, coordsAtual.lng]);
    return arr;
  }, [coordsAtual, destino.coordenadas.lat, destino.coordenadas.lng]);

  return (
    <div className="p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">🗺️ Distância para a Paraíba</h1>
        <p className="text-muted-foreground">Planeje sua viagem para João Pessoa, PB</p>
      </div>

      {/* Localização Atual */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
            <MapPin className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Sua Localização</h3>
            <p className="text-muted-foreground text-sm">{localizacaoAtual}</p>
          </div>
        </div>

        {permissaoNegada && (
          <div className="bg-muted/50 p-4 rounded-lg border border-border">
            <p className="text-sm text-muted-foreground">
              💡 Permita o acesso à localização para calcular a distância exata até a Paraíba.
            </p>
          </div>
        )}
      </Card>

      {/* Destino */}
      <Card className="p-6 bg-gradient-secondary text-secondary-foreground">
        <div className="text-center">
          <div className="text-4xl mb-4">🏖️</div>
          <h2 className="text-2xl font-bold mb-2">{destino.nome}</h2>
          <p className="text-secondary-foreground/90 mb-4">
            Capital da Paraíba, conhecida por suas belas praias e rica história
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
            {destino.pontosTuristicos.map((ponto, index) => (
              <div key={index} className="bg-secondary-foreground/10 p-2 rounded-lg">
                {ponto}
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Informações da Viagem (placeholders) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 text-center">
          <Route className="h-8 w-8 text-primary mx-auto mb-3" />
          <h3 className="font-semibold text-foreground mb-2">Distância</h3>
          <p className="text-2xl font-bold text-primary">Aproximadamente 2700km</p>
          <p className="text-sm text-muted-foreground">Eu teria que ir e voltar umas 43 vezes pra decorar</p>
        </Card>

        <Card className="p-6 text-center">
          <Clock className="h-8 w-8 text-secondary mx-auto mb-3" />
          <h3 className="font-semibold text-foreground mb-2">Tempo</h3>
          <p className="text-2xl font-bold text-secondary">6hrs</p>
          <p className="text-sm text-muted-foreground">Tempo estimado</p>
        </Card>

        <Card className="p-6 text-center">
          <Navigation className="h-8 w-8 text-tertiary mx-auto mb-3" />
          <h3 className="font-semibold text-foreground mb-2">Direção</h3>
          <p className="text-2xl font-bold text-tertiary">Nordeste</p>
          <p className="text-sm text-muted-foreground">Pra lá</p>
        </Card>
      </div>

      {/* Mapa Interativo */}
      <Card className="p-6">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Mapa Interativo
        </h3>

        <div className="rounded-lg overflow-hidden border border-border">
          <MapContainer
            style={{ height: "420px", width: "100%" }}
            center={[destino.coordenadas.lat, destino.coordenadas.lng]}
            zoom={12}
            scrollWheelZoom={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* Ajusta visão aos pontos disponíveis */}
            <FitBounds points={pontosMapa} />

            {/* Destino */}
            <Marker
              position={[destino.coordenadas.lat, destino.coordenadas.lng]}
              icon={markerIcon}
            >
              <Popup>
                <strong>{destino.nome}</strong>
                <br />
                {destino.coordenadas.lat}, {destino.coordenadas.lng}
              </Popup>
            </Marker>

            {/* Usuário (se disponível) */}
            {coordsAtual && (
              <Marker position={[coordsAtual.lat, coordsAtual.lng]} icon={markerIcon}>
                <Popup>
                  <strong>Você está aqui</strong>
                  <br />
                  {coordsAtual.lat.toFixed(4)}, {coordsAtual.lng.toFixed(4)}
                </Popup>
              </Marker>
            )}

            {/* Linha entre os pontos */}
            {coordsAtual && (
              <Polyline
                positions={[
                  [coordsAtual.lat, coordsAtual.lng],
                  [destino.coordenadas.lat, destino.coordenadas.lng],
                ]}
              />
            )}
          </MapContainer>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-4">
          <Button onClick={abrirGoogleMaps} className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Abrir no Google Maps
          </Button>

          <Button onClick={abrirWaze} variant="outline" className="flex items-center gap-2">
            <Navigation className="h-4 w-4" />
            Abrir no Waze
          </Button>
        </div>
      </Card>

      {/* Dicas de Viagem */}
      <Card className="p-6 bg-muted/50">
        <h3 className="font-semibold text-foreground mb-4">🎒 Dicas para sua viagem</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium text-foreground mb-2">🌞 Melhor época</h4>
            <p className="text-sm text-muted-foreground">
              Durante o ano todo! O clima é tropical com temperaturas amenas.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-2">🏨 Hospedagem</h4>
            <p className="text-sm text-muted-foreground">
              Tambaú e Cabo Branco são as regiões mais procuradas. Mais você pode ficar na casa dos seus pais mesmo.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-2">🍽️ Gastronomia</h4>
            <p className="text-sm text-muted-foreground">
              Experimente a macaxeira, tapioca e o delicioso peixe grelhado.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-2">🚗 Transporte</h4>
            <p className="text-sm text-muted-foreground">
              Carro próprio ou aluguel são ideais para conhecer as praias. Mas você tem o carro dos seus pais.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
