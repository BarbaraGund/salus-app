// Dados fictícios (mock) utilizados para simular a Salus Band e o backend
// até que a integração com o dispositivo e a API reais esteja disponível.

export const DEFAULT_VITALS = {
  temperature: 36.8, // °C
  spo2: 98, // %
  heartRate: 72, // bpm
  respiratoryRate: 16, // breaths/min
  symptoms: [],
  lastUpdated: new Date().toISOString(),
};

export const CHECKIN_HISTORY = [
  { label: "Seg", value: 78, status: "normal" },
  { label: "Ter", value: 82, status: "normal" },
  { label: "Qua", value: 55, status: "atencao" },
  { label: "Qui", value: 90, status: "normal" },
  { label: "Sex", value: 84, status: "normal" },
  { label: "Sab", value: 58, status: "atencao" },
  { label: "Dom", value: 88, status: "normal" },
];

export const VACCINATION = [
  { dose: "Dose 1", date: "15/01/2024", done: true },
  { dose: "Dose 2", date: "15/02/2024", done: true },
  { dose: "Dose 3 (Reforço)", date: "15/03/2024", done: true },
];

export const MEDICAL_HISTORY = {
  conditions: ["Hipertensão controlada"],
  allergies: [],
  appointments: [
    { title: "Check-up de rotina", date: "02/06/2026" },
    { title: "Consulta cardiologista", date: "18/04/2026" },
  ],
};

export const ALERTS = [
  {
    id: "1",
    level: "red",
    title: "Zona Contaminada Detectada",
    description: "Rua XV de Novembro - Centro • 12 casos confirmados",
    meta: "Atualizado há 10 min",
  },
  {
    id: "2",
    level: "yellow",
    title: "Aumento de Casos na Região",
    description:
      "Bairro Bela Vista registrou aumento de 8% nos casos de síndrome gripal",
    meta: "Atualizado hoje",
  },
  {
    id: "3",
    level: "green",
    title: "Sua Região está Segura",
    description: "Nenhum caso confirmado em um raio de 2km da sua localização",
    meta: "Atualizado agora",
  },
];

// Gravataí/RS — centro da cidade utilizado como localização padrão
// registrada na tela de mapa.
export const CITY_CENTER = {
  name: "Gravataí, RS",
  latitude: -29.9411,
  longitude: -50.9926,
};

export const RISK_ZONES = [
  {
    id: "z1",
    latitude: -29.9398,
    longitude: -50.991,
    radiusMeters: 350,
    level: "red",
    label: "Zona de Risco - Centro",
  },
  {
    id: "z2",
    latitude: -29.9455,
    longitude: -50.9975,
    radiusMeters: 250,
    level: "yellow",
    label: "Atenção - Bela Vista",
  },
];

// Lista de hospitais próximos com leitos disponíveis e tempo estimado de
// espera. Esses dados são utilizados na aba "Mapa" (Hospitais Próximos)
// e também para recomendar um hospital quando o resultado do check-in
// indicar uma condição preocupante.
export const NEARBY_HOSPITALS = [
  {
    id: "h1",
    name: "Hospital Santa Maria",
    address: "Rua XV de Novembro, 500 - Centro",
    distanceKm: 1.2,
    bedsAvailable: 12,
    bedsTotal: 40,
    waitMinutes: 20,
    latitude: -29.9382,
    longitude: -50.9889,
  },
  {
    id: "h2",
    name: "Hospital Municipal de Gravataí",
    address: "Av. Bento Gonçalves, 1200",
    distanceKm: 2.8,
    bedsAvailable: 3,
    bedsTotal: 60,
    waitMinutes: 55,
    latitude: -29.9467,
    longitude: -50.9852,
  },
  {
    id: "h3",
    name: "Hospital São Camilo",
    address: "Av. Assis Brasil, 850",
    distanceKm: 3.5,
    bedsAvailable: 8,
    bedsTotal: 35,
    waitMinutes: 35,
    latitude: -29.9349,
    longitude: -50.9902,
  },
];

// Rotas seguras (demonstração) evitando as zonas de risco marcadas no mapa.
export const SAFE_ROUTES = [
  {
    id: "r1",
    hospitalId: "h1",
    description: "Via Av. Bento Gonçalves — evita a Zona Vermelha do Centro",
    distanceKm: 2.1,
    etaMinutes: 6,
  },
  {
    id: "r2",
    hospitalId: "h2",
    description:
      "Via Rua Marechal Deodoro — trânsito moderado, sem áreas de risco",
    distanceKm: 3.4,
    etaMinutes: 9,
  },
  {
    id: "r3",
    hospitalId: "h3",
    description: "Via Av. Assis Brasil — rota mais rápida disponível agora",
    distanceKm: 1.8,
    etaMinutes: 5,
  },
];

// Opções para o agendamento de consulta (Perfil). 3 opções por campo, como
// pedido para fins de demonstração — todas em locais reais de Gravataí/RS.
export const SPECIALTIES = ["Clínico Geral", "Cardiologista", "Pediatra"];

export const DOCTORS = [
  "Dra. Fernanda Souza",
  "Dr. Ricardo Alves",
  "Dra. Camila Rocha",
];

export const APPOINTMENT_LOCATIONS = [
  {
    name: "Hospital Santa Maria",
    type: "Hospital",
    address: "Rua XV de Novembro, 500 - Centro, Gravataí/RS",
  },
  {
    name: "Clínica Vida Saudável",
    type: "Clínica",
    address: "Av. Assis Brasil, 620 - Gravataí/RS",
  },
  {
    name: "UBS Central Gravataí",
    type: "Clínica (UBS)",
    address: "Rua Bahia, 210 - Centro, Gravataí/RS",
  },
];

export const APPOINTMENT_TIMES = [
  "Hoje, 15:30",
  "Amanhã, 09:00",
  "Quinta-feira, 14:00",
];

export const PLACES = [
  {
    id: "h1",
    type: "hospital",
    name: "Hospital Santa Maria",
    latitude: -29.9382,
    longitude: -50.9889,
    address: "Rua XV de Novembro, 500",
    beds: { available: 12, total: 40 },
  },
  {
    id: "h2",
    type: "hospital",
    name: "Hospital Municipal de Gravataí",
    latitude: -29.9467,
    longitude: -50.9852,
    address: "Av. Bento Gonçalves, 1200",
    beds: { available: 3, total: 60 },
  },
  {
    id: "f1",
    type: "farmacia",
    name: "Farmácia Popular",
    latitude: -29.9421,
    longitude: -50.9948,
    address: "Rua Marechal Deodoro, 88",
  },
  {
    id: "f2",
    type: "farmacia",
    name: "Drogaria Central",
    latitude: -29.9439,
    longitude: -50.99,
    address: "Av. Assis Brasil, 300",
  },
  {
    id: "u1",
    type: "ubs",
    name: "UBS Centro",
    latitude: -29.9405,
    longitude: -50.9965,
    address: "Rua Bahia, 210",
  },
  {
    id: "u2",
    type: "ubs",
    name: "UBS Bela Vista",
    latitude: -29.9472,
    longitude: -50.9932,
    address: "Rua dos Andradas, 45",
  },
];
