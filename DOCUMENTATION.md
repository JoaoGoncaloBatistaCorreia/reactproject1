# React Project 1 - Documentação Completa

## 📋 Visão Geral

**React Project 1** é uma aplicação web moderna desenvolvida com **React 19**, **TypeScript** e **Vite**. O projeto integra autenticação Firebase, IA generativa com Google Gemini e visualização de dados com Recharts. A aplicação oferece um sistema completo de login, registro e dashboard interativo.

### Composição de Linguagens
- **TypeScript**: 92.9% (Núcleo da aplicação)
- **CSS**: 2.8% (Estilos)
- **JavaScript**: 2.7% (Configurações e utilitários)
- **HTML**: 1.6% (Templates)

---

## 🏗️ Arquitetura da Aplicação

### Estrutura de Diretórios

```
reactproject1/
├── src/
│   ├── components/         # Componentes React reutilizáveis
│   ├── config/            # Configurações (Firebase, API keys)
│   ├── context/           # Contexto React (Tema, Estado Global)
│   ├── styles/            # Arquivos CSS globais
│   ├── App.tsx            # Componente raiz da aplicação
│   └── main.tsx           # Ponto de entrada
├── public/                # Arquivos estáticos
├── index.html             # Template HTML principal
├── vite.config.ts         # Configuração do Vite
├── tsconfig.json          # Configuração TypeScript
├── eslint.config.js       # Configuração ESLint
├── package.json           # Dependências e scripts
└── README.md              # Readme padrão do template
```

---

## 📦 Dependências Principais

### Produção
```json
{
  "@google/genai": "^1.50.1",                    // API Generativa do Google
  "@google/generative-ai": "^0.24.1",            // SDK Gemini
  "bootstrap": "^5.3.8",                         // Framework CSS
  "firebase": "^12.12.1",                        // Autenticação e Backend
  "react": "^19.2.5",                            // Framework UI
  "react-dom": "^19.2.5",                        // Renderização DOM
  "react-router-dom": "^7.14.2",                 // Roteamento
  "recharts": "^3.8.1"                           // Visualização de Dados
}
```

### Desenvolvimento
- **Vite**: Bundler rápido de aplicações
- **TypeScript**: Tipagem estática
- **ESLint**: Verificação de código
- **React Refresh**: Hot Module Replacement (HMR)

---

## 🛣️ Rotamento da Aplicação

A aplicação usa **React Router DOM v7** para navegação entre páginas:

| Rota | Componente | Descrição |
|------|-----------|-----------|
| `/` | `LandingPage` | Página inicial/pública |
| `/login` | `Login` | Formulário de login |
| `/register` | `Register` | Formulário de registro |
| `/homepage` | `Homepage` | Página inicial autenticada |
| `/dashboard` | `Dashboard` | Dashboard principal com dados |
| `/error` | `ErrorPage` | Página de erro |
| `*` | `ErrorPage` | Rota não encontrada (404) |

---

## 🧩 Componentes Principais

### App.tsx
**Componente raiz da aplicação**
- Gerencia o contexto de tema
- Define todas as rotas disponíveis
- Fornece o ThemeContext aos componentes filhos

```typescript
// Estrutura básica:
- useState para gerenciar tema (light/dark)
- BrowserRouter para roteamento
- Routes para definição de rotas
- ThemeContext.Provider para contexto global
```

### LandingPage.tsx
**Página inicial da aplicação**
- Apresenta a aplicação
- Oferece links para Login e Register

### Login.tsx
**Autenticação de usuários**
- Integração com Firebase
- Validação de formulário
- Redirecionamento após login bem-sucedido

### Register.tsx
**Registro de novos usuários**
- Integração com Firebase
- Criação de novas contas
- Validação de dados

### Homepage.tsx
**Página principal após autenticação**
- Recebe `setTheme` como prop
- Permite alternância de tema
- Acesso ao Dashboard

### Dashboard.tsx
**Painel principal de controle**
- Exibe dados estatísticos
- Integração com Google Gemini para IA
- Inclui visualizações com **BarChartComponent**
- Menu lateral com **LeftMenu**

### AppGemini.tsx
**Integração com Google Gemini**
- Comunicação com API de IA generativa
- Processamento de respostas
- Interface de chat/consultas

### BarChartComponent.tsx
**Componente de visualização**
- Utiliza **Recharts** para gráficos
- Exibe dados em formato de barras
- Reutilizável em diferentes contextos

### LeftMenu.tsx
**Menu lateral de navegação**
- Facilita navegação entre seções
- Pode incluir links e opções do usuário

### Header.tsx
**Cabeçalho da aplicação**
- Navegação principal
- Branding

### Footer.tsx
**Rodapé da aplicação**
- Informações adicionais
- Links úteis

### ErrorPage.tsx
**Página de erro**
- Exibida quando rota não encontrada
- Oferece opção de voltar à página inicial

---

## 🎨 Contexto e Temas

### ThemeContext
**Localização**: `src/context/ThemeContext`

O contexto é definido no `App.tsx` e fornece:
- Estado de tema atual (`light` ou `dark`)
- Função para alternar tema (passada para `Homepage`)

**Tipo Theme**:
```typescript
type Theme = "light" | "dark"
```

---

## 🔐 Autenticação e Backend

### Firebase Integration
- **Autenticação**: Login/Registro de usuários
- **Firestore**: Armazenamento de dados
- **Realtime Database**: Sincronização em tempo real

**Configuração**: `src/config/` (não documentado publicamente)

---

## 🤖 Inteligência Artificial

### Google Gemini API
- **Componente**: `AppGemini.tsx`
- **Funcionalidade**: Respostas de IA generativa
- **Casos de Uso**: Análise de dados, recomendações, processamento de consultas

**Dependências**:
- `@google/genai`
- `@google/generative-ai`

---

## 📊 Visualização de Dados

### Recharts
- **Componente**: `BarChartComponent.tsx`
- **Tipo**: Gráficos de barras
- **Uso**: Dashboard para exibir dados estatísticos
- **Extensível**: Pode ser expandido com outros tipos de gráficos (LineChart, PieChart, etc.)

---

## 🎯 Scripts Disponíveis

Execute no terminal com `npm run`:

```bash
npm run dev       # Inicia servidor de desenvolvimento (Vite HMR)
npm run build     # Compila TypeScript e faz build com Vite
npm run lint      # Verifica código com ESLint
npm run preview   # Visualiza build de produção localmente
```

---

## 🛠️ Tecnologias e Ferramentas

| Categoria | Tecnologia | Versão | Propósito |
|-----------|-----------|--------|----------|
| **Runtime** | Node.js | - | Execução de scripts |
| **Bundler** | Vite | 8.0.9 | Build rápido e HMR |
| **UI Framework** | React | 19.2.5 | Interface de usuário |
| **Linguagem** | TypeScript | ~6.0.2 | Tipagem estática |
| **Roteamento** | React Router | 7.14.2 | Navegação entre páginas |
| **CSS Framework** | Bootstrap | 5.3.8 | Estilos base |
| **IA** | Google Gemini | 0.24.1 | Capacidades generativas |
| **Backend** | Firebase | 12.12.1 | Autenticação e dados |
| **Gráficos** | Recharts | 3.8.1 | Visualização de dados |
| **Linter** | ESLint | 9.39.4 | Verificação de código |

---

## 📝 Configuração TypeScript

### tsconfig.json
```json
{
  "extends": "./tsconfig.app.json"
}
```

### tsconfig.app.json
Configuração específica da aplicação:
- Lib target: ES2020 + DOM
- Módulos: ES2020
- JSX: react-jsx
- Strict mode habilitado

### tsconfig.node.json
Configuração para arquivos de configuração (Vite, ESLint)

---

## 🎨 Estilos

### Estrutura CSS
- **Bootstrap** como framework base
- **CSS customizado**: `src/styles/theme.css`
- Suporte a tema claro/escuro via contexto

**Importações globais** (`src/main.tsx`):
```typescript
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles/theme.css'
```

---

## ✅ Qualidade de Código

### ESLint Configuration
- Configuração padrão com suporte TypeScript
- Plugins: `react-hooks`, `react-refresh`
- Análise automática com `npm run lint`

### Recomendações para Produção
Para aplicações em produção, considere:
```javascript
// Usar type-aware lint rules
tseslint.configs.recommendedTypeChecked

// Ou mais rigoroso
tseslint.configs.strictTypeChecked

// Adicionar plugins adicionais
eslint-plugin-react-x
eslint-plugin-react-dom
```

---

## 🚀 Como Começar

### 1. Instalação
```bash
npm install
```

### 2. Desenvolvimento
```bash
npm run dev
# Acesse http://localhost:5173
```

### 3. Build
```bash
npm run build
```

### 4. Preview
```bash
npm run preview
```

---

## 📋 Checklist de Funcionalidades

- ✅ Autenticação com Firebase
- ✅ Registro de usuários
- ✅ Sistema de temas (light/dark)
- ✅ Dashboard com dados
- ✅ Integração com Google Gemini
- ✅ Visualização de gráficos (Recharts)
- ✅ Navegação com React Router
- ✅ Interface com Bootstrap
- ✅ Tipagem TypeScript completa

---

## 🔄 Fluxo de Autenticação

```
LandingPage
    ↓
├─ Login → Firebase Auth → Homepage
└─ Register → Firebase Auth → Homepage
    ↓
Homepage (com setTheme)
    ↓
Dashboard (dados + gráficos + IA)
```

---

## 📚 Recursos Adicionais

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Google Gemini API](https://ai.google.dev/)
- [Recharts Documentation](https://recharts.org/)
- [React Router Documentation](https://reactrouter.com/)
- [Bootstrap Documentation](https://getbootstrap.com/docs/)

---

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique a documentação oficial das dependências
2. Consulte os logs de erro do console
3. Execute `npm run lint` para verificar erros de código
4. Verifique as configurações de API (Firebase, Gemini)

---

## 📄 Licença

Projeto sem licença especificada. Verifique `LICENSE.md` se disponível.

---

**Documentação atualizada**: 14 de Maio de 2026  
**Repositório**: `JoaoGoncaloBatistaCorreia/reactproject1`  
**Ramo padrão**: `main`

