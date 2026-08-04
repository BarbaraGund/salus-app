// Bot de triagem baseado em regras simples. Este código simula a "camada de
// decisão" que futuramente poderá ser implementada por um backend ou modelo
// de inteligência artificial, mantendo o comportamento definido na
// especificação do projeto:
//
// - Leituras normais: tranquiliza o usuário.
// - Sintomas leves: orienta cuidados em casa e monitoramento.
// - Sintomas moderados (ex.: baixa SpO₂ ou febre): recomenda o hospital mais
//   próximo com leitos disponíveis ou telemedicina, caso não haja risco de
//   superlotação.
// - Palavras-chave de emergência: recomenda atendimento hospitalar imediato
//   ou acionamento dos serviços de emergência.

const RULES = [
  {
    keywords: ["falta de ar", "dificuldade para respirar", "sufoc"],
    reply:
      "Falta de ar pode ser um sinal importante. Recomendo procurar atendimento presencial o quanto antes. Vou te mostrar o hospital mais próximo com leitos disponíveis na aba Mapa.",
    action: "hospital",
  },
  {
    keywords: ["febre", "febril", "quente"],
    reply:
      "Febre pode acompanhar diversas infecções, inclusive respiratórias. Beba bastante água, monitore sua temperatura a cada poucas horas e evite contato próximo com outras pessoas. Se passar de 38.5°C ou vier acompanhada de falta de ar, procure atendimento.",
    action: "monitor",
  },
  {
    keywords: ["tosse", "tossindo"],
    reply:
      "Tosse persistente merece atenção. Se estiver seca e vier com febre ou cansaço, pode ser um quadro viral. Continue monitorando seus sinais vitais por aqui e considere uma teleconsulta se não melhorar em 48h.",
    action: "telemedicine",
  },
  {
    keywords: ["cansaço", "cansada", "cansado", "fadiga"],
    reply:
      "Cansaço fora do comum pode estar ligado a diversas causas. Vou registrar esse sintoma no seu histórico. Descanse e beba água — se vier acompanhado de outros sintomas, me avise.",
    action: "monitor",
  },
  {
    keywords: ["dor no peito", "aperto no peito"],
    reply:
      "Dor no peito é um sintoma que exige avaliação imediata. Por segurança, recomendo ir a um pronto-socorro agora. Abrindo o hospital mais próximo com leitos disponíveis.",
    action: "hospital",
  },
  {
    keywords: ["covid", "coronavírus", "teste positivo"],
    reply:
      "Entendido. Vou te orientar: isole-se de outras pessoas, use máscara em áreas comuns, monitore sua saturação e temperatura diariamente por aqui. Se a saturação cair abaixo de 94% ou sentir falta de ar, procure atendimento imediatamente.",
    action: "monitor",
  },
  {
    keywords: ["obrigado", "obrigada", "valeu"],
    reply: "Disponha! Estou por aqui monitorando seus sinais. Cuide-se 💚",
    action: null,
  },
  {
    keywords: ["vacin"],
    reply:
      "Sua vacinação está em dia! Você tem 3 doses registradas — pode conferir as datas completas na aba Início, na seção Vacinação.",
    action: null,
  },
  {
    keywords: ["check-in", "checkin", "check in"],
    reply:
      "O check-in diário lê seus sinais vitais (temperatura, saturação, frequência cardíaca e respiratória) através da Salus Band. Vou te levar até lá — toque em 'Fazer Check-in' na tela Início.",
    action: "checkin",
  },
  {
    keywords: [
      "mapa",
      "hospitais no mapa",
      "hospital mais próximo",
      "hospital mais proximo",
    ],
    reply:
      "Na aba Mapa você encontra as zonas de risco da cidade, e dois botões: 'Hospitais Próximos' (mostra leitos vagos e tempo de espera) e 'Rota Segura' (evita áreas contaminadas no caminho). Vou te levar pra lá.",
    action: "map",
  },
  {
    keywords: [
      "agendar consulta",
      "marcar consulta",
      "marcar uma consulta",
      "consulta médica",
      "consulta medica",
    ],
    reply:
      "Posso te ajudar a agendar! No seu Perfil, toque em '+ Agendar' na seção Minhas Consultas — você escolhe especialidade, médico, local e horário. Vou te levar pra lá.",
    action: "appointment",
  },
  {
    keywords: ["pulseira", "band", "salus band"],
    reply:
      "A Salus Band é o dispositivo vestível que monitora seus sinais vitais em tempo real. Você confere o status dela (bateria e conexão) na aba Perfil, em 'Status da Pulseira'.",
    action: null,
  },
  {
    keywords: ["alerta", "notificaç", "notificac"],
    reply:
      "Os alertas mostram zonas de risco perto de você e avisos da sua região, além de notificações de consultas agendadas — o sininho fica vermelho quando há algo novo pra ver. Vou te levar até lá.",
    action: "alerts",
  },
  {
    keywords: [
      "o que o app faz",
      "como funciona o app",
      "funções do app",
      "funcoes do app",
      "o que é o salus",
      "o que e o salus",
    ],
    reply:
      "O Salus monitora seus sinais vitais em tempo real, mostra zonas de risco de doenças no mapa, indica hospitais com leitos disponíveis, te ajuda a agendar consultas e manter a vacinação em dia — tudo em um só lugar.",
    action: null,
  },
];

const DEFAULT_REPLIES = [
  "Entendi. Pode me contar um pouco mais sobre o que está sentindo? (ex: febre, tosse, falta de ar, dor)",
  "Estou registrando isso. Seus sinais vitais atuais estão dentro da faixa normal — vou continuar monitorando.",
  "Se os sintomas piorarem, me avise para eu te orientar sobre o hospital ou UBS mais próximo.",
];

// Perguntas sugeridas exibidas como atalhos na tela de Chat — uma mistura
// de dúvidas de saúde e dúvidas sobre as funções do próprio app.
export const SUGGESTED_QUESTIONS = [
  "Como funciona o check-in diário?",
  "Como vejo hospitais no mapa?",
  "Como agendo uma consulta?",
  "Estou com febre, o que eu faço?",
  "O que significam os alertas?",
  "Minha vacinação está em dia?",
];

export function getBotReply(userText) {
  const text = (userText || "").toLowerCase();

  for (const rule of RULES) {
    if (rule.keywords.some((k) => text.includes(k))) {
      return { text: rule.reply, action: rule.action };
    }
  }

  const fallback =
    DEFAULT_REPLIES[Math.floor(Math.random() * DEFAULT_REPLIES.length)];
  return { text: fallback, action: null };
}

export function evaluateVitals({
  temperature,
  spo2,
  heartRate,
  respiratoryRate,
}) {
  // Realiza uma triagem simplificada utilizando os dados atuais dos sinais vitais.
  if (spo2 < 92 || temperature >= 39) {
    return {
      level: "red",
      title: "Atenção: procure atendimento",
      message:
        "Seus sinais indicam um possível quadro de gravidade. Recomendamos ir a um hospital com leitos disponíveis o quanto antes.",
      action: "hospital",
    };
  }
  if (
    spo2 < 95 ||
    temperature >= 37.8 ||
    heartRate > 100 ||
    respiratoryRate > 22
  ) {
    return {
      level: "yellow",
      title: "Sinais de atenção",
      message:
        "Alguns sinais estão fora da faixa ideal. Recomendamos uma teleconsulta para avaliação e continuar monitorando por aqui.",
      action: "telemedicine",
    };
  }
  return {
    level: "green",
    title: "Tudo normal por aqui",
    message: "Seus sinais vitais estão dentro da faixa saudável.",
    action: null,
  };
}
