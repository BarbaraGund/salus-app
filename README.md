<div align="center">

# 🩺 Salus

### Monitoramento de saúde e rastreamento de doenças em tempo real

![Expo](https://img.shields.io/badge/Expo-SDK%2054-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.81-61DAFB?logo=react&logoColor=black)
![React Navigation](https://img.shields.io/badge/React%20Navigation-7-6b52ae)
![License](https://img.shields.io/badge/license-MIT-green)

</div>

---

## 📚 Sobre o Projeto

| | |
|---|---|
| **Aluno(a)** | *Bárbara Gund Machado* |
| **Curso** | *Técnico em Informática* |
| **Disciplina** | *Design/UX/UI* |
| **Professor(a)** | *Wesley Barato* |
| **Data** | *[Agosto/2026* |

O **Salus** é um app de monitoramento de saúde pessoal e rastreamento de
doenças, pensado para funcionar com uma pulseira vestível (Salus Band) que
colhe sinais vitais em tempo real. O app indica hospitais com leitos
disponíveis, mostra zonas de risco no mapa, permite agendar consultas médicas
e conta com um assistente de chat para dúvidas de saúde e sobre o próprio app.

> 📄 **Documentação completa** (explicando cada tela, tecnologia e decisão
> técnica em detalhes, com glossário incluído) disponível em
> [`docs/Salus_Documentacao.docx`](./docs/Salus_Documentacao.docx).

## 📱 Capturas de Tela

| Login | Início | Mapa | Chat | Perfil |
|:-----:|:------:|:-----:|:----:|:------:|
| ![Login](./screenshots/login.png) | ![Início](./screenshots/inicio.png) | ![Mapa](./screenshots/mapa.png) | ![Alerta](./screenshots/alerta.png) | ![Perfil](./screenshots/perfil.png) |

## ⚠️ Leia antes de testar: problema comum de conexão

Se o QR Code não conectar no Expo Go e aparecer o erro
`java.io.IOException: Failed to download remote update`, é porque a rede
Wi-Fi em uso está isolando os dispositivos entre si (comum em redes de
faculdades, empresas ou outras redes públicas/administradas).

**Solução:** inicie o projeto sempre com:

```bash
npx expo start --tunnel
```

em vez do comando padrão `npx expo start`. Mais detalhes na Seção 8.5 da
documentação completa.

## 🚀 Como rodar rapidamente

```bash
npm install
npx expo install --fix
npx expo start --tunnel
```

Depois, escaneie o QR Code exibido no terminal com o app **Expo Go**
(disponível na Play Store / App Store).

---

## ✅ O que já está implementado

### Etapa 1 — Fundação
- Projeto Expo configurado (`app.json`, `babel.config.js`, `package.json`)
- Estrutura de pastas (`src/theme`, `src/components`, `src/context`,
  `src/navigation`, `src/services`, `src/screens`)
- React Navigation (Stack + Bottom Tabs) com navegação completa entre todas as telas
- Tema global (`src/theme/colors.js`, `src/theme/typography.js`)
- Logo do Salus em SVG (`src/components/Logo.js`)
- Componentes base reutilizáveis (botão, input, cards, gráfico de barras, etc.)

### Etapa 2 — Interface
Todas as telas do plano foram criadas com UI completa:
Splash, Login, Cadastro, Dashboard (Início), Monitoramento, Histórico, Mapa,
Alertas, Chat, Perfil, Configurações e Agendamento de Consulta.

### Etapa 3 — Funcionalidades
- Cadastro e login com persistência real via `AsyncStorage`
  (`src/context/AuthContext.js`) — todos os campos do cadastro são obrigatórios
- Perfil editável (nome, email, telefone, endereço) salvo no dispositivo
- Simulação da **Salus Band** (bateria, status de conexão)
- Check-in diário alterna entre um resultado **bom** e um **ruim** a cada
  toque (para fins de demonstração, já que a pulseira física ainda não existe).
  Quando o resultado é ruim, mostra automaticamente um hospital com leitos
  vagos e tempo de espera estimado.
- Histórico com gráfico de barras dos últimos 7 dias
- **Agendamento de consulta** (Perfil → "+ Agendar"): escolha de especialidade,
  médico, local (clínica/hospital) e horário — 3 opções em cada campo, com
  locais reais de Gravataí/RS
- **Notificações**: toda consulta agendada aparece como notificação na aba
  Alertas (e resumida no Perfil), com selo vermelho de não lidas tanto no
  ícone da aba Alertas quanto no sino da tela Início. O selo some
  automaticamente ao visitar a aba Alertas.
- Chat com assistente baseado em regras (`src/services/chatBot.js`) — responde
  tanto dúvidas de saúde (febre, tosse, falta de ar, dor no peito etc.) quanto
  dúvidas sobre as funções do app (check-in, mapa, consultas, alertas, pulseira),
  com chips de perguntas sugeridas e navegação direta para a tela relevante
- Tela de Alertas com dados simulados de zonas de risco

### Etapa 4 — Mapa
- Mapa real (`src/screens/MapScreen.js`) usando **Leaflet + OpenStreetMap**
  dentro de uma WebView — **gratuito, sem necessidade de API key**
- Centralizado na cidade cadastrada (Gravataí/RS por padrão)
- Áreas de risco, Hospitais, Farmácias e UBS marcados no mapa
- Botão **"Hospitais Próximos"**: mostra hospital com distância, leitos vagos
  e tempo de espera (cicla entre 3 hospitais de demonstração a cada toque)
- Botão **"Rota Segura"**: mostra uma rota até um hospital evitando áreas
  contaminadas, com distância e tempo estimado (cicla entre 3 rotas demo)

### Etapa 5 — Refinamento
- Animações: fade-in na Splash, efeito de "pressionar" nos botões primários
- Pull-to-refresh no Dashboard e na tela de Alertas
- `ErrorBoundary` envolvendo todo o app (tela de erro amigável em vez de crash)
- Correção de bug de locale (`toLocaleDateString`) no rótulo de dia da semana

## 🧩 Diferença importante: Mapa

O plano pedia OpenStreetMap — implementei usando **Leaflet.js dentro de uma
WebView** (`react-native-webview`), em vez da biblioteca `react-native-maps`.
Motivo: `react-native-maps` no Android depende do Google Maps SDK nativo
(exige API key/conta no Google Cloud mesmo para exibir tiles do OSM). A
abordagem com Leaflet funciona 100% grátis, sem chave, em iOS e Android.

## 🛠️ Correções aplicadas (histórico)

Durante os testes reais em máquina Windows, encontramos e corrigimos alguns
problemas de configuração deste projeto:

1. **`babel-preset-expo` faltando** em `devDependencies` — causava o erro
   `TypeError: Cannot read properties of undefined (reading 'transformFile')`
   ao rodar `npx expo start`.
2. **`"plugins": ["react-native-webview"]`** indevido em `app.json` — essa
   biblioteca não precisa ser declarada como plugin, e isso quebrava o bundle
   web (`npx expo start` + tecla `w`).
3. **Downgrade do SDK do Expo (57 → 54)** — o projeto originalmente usava o
   Expo SDK 57 (o mais recente disponível via npm no momento em que foi
   criado), mas o app **Expo Go** publicado na Play Store/App Store ainda não
   havia sido atualizado para suportar essa versão (ficou preso na fila de
   revisão das lojas por um tempo — isso é uma limitação da própria Expo, não
   do nosso código). O erro `"Project is incompatible with this version of
   Expo Go"` no celular é exatamente esse sintoma. Como o **SDK 54** é a
   versão que a Expo confirmou manter disponível nas lojas durante essa
   transição, ajustei todas as dependências do projeto (`react`,
   `react-native`, `react-native-svg`, `react-native-webview`, etc.) para as
   versões exatas usadas pelo SDK 54.

   **Se no futuro você atualizar o Expo Go pela Play Store/App Store e ele já
   estiver numa versão mais nova (SDK 55+)**, pode ser necessário atualizar o
   projeto de volta com `npx expo install expo@latest` seguido de
   `npx expo install --fix` para ficar compatível de novo. Se aparecer o
   mesmo erro de incompatibilidade, o mais seguro é sempre perguntar "qual
   SDK o Expo Go do meu celular suporta agora?" e alinhar o projeto a ele.

Se você baixou uma cópia anterior deste projeto e ainda vê esses erros, pegue
a versão mais recente do zip — todos os itens acima já estão corrigidos aqui.

## 🚀 Como rodar

Pré-requisitos: Node.js LTS instalado e o app **Expo Go** no seu celular
(ou um emulador Android/iOS configurado).

```bash
# 1. Instalar dependências
npm install

# 2. Garantir que as libs nativas estão na versão certa para a sua versão do Expo
npx expo install --fix

# 3. Rodar o projeto
npx expo start
```

Depois é só escanear o QR Code com o app **Expo Go** (Android) ou a Câmera
(iOS), ou pressionar `a` / `i` no terminal para abrir num emulador.

## 📁 Estrutura de pastas

```
salus-app/
├── App.js
├── app.json
├── babel.config.js
├── package.json
├── LICENSE
├── screenshots/             # prints de tela
├── assets/                  # ícone e splash screen
└── src/
    ├── theme/               # cores e tipografia
    ├── components/          # componentes reutilizáveis (Logo, botões, cards...)
    ├── context/             # AuthContext (login, perfil, pulseira, consultas)
    ├── navigation/          # Stacks e Tabs (React Navigation)
    ├── services/            # storage (AsyncStorage), dados mockados, chat bot
    └── screens/             # todas as telas do app
```

## 🔜 Próximos passos sugeridos

1. **Integração real com a Salus Band** — hoje os sinais vitais são simulados
   em `MonitoringScreen.js`; a integração real exigiria Bluetooth Low Energy
   (`react-native-ble-plx`) e o protocolo específico do fabricante da pulseira.
2. **Backend** — hoje tudo roda 100% local (AsyncStorage). Para sincronizar
   dados entre dispositivos, mandar alertas push reais e agregar dados de
   várias pessoas no mapa de risco, será necessário um backend (Node.js,
   Firebase, Supabase etc.) e um banco de dados.
3. **Autenticação real** — login/senha hoje ficam salvos localmente em
   texto simples só para fins de demonstração; em produção use um serviço de
   autenticação de verdade (Firebase Auth, Supabase Auth, Auth0 etc.) com
   senhas criptografadas.
4. **Notificações push** — para alertas de área de risco em tempo real
   (`expo-notifications`).
5. **Testes** — Jest + React Native Testing Library.
