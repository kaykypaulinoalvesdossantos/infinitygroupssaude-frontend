# Status do Frontend — Infinity Saúde

Este documento consolida o estado atual do desenvolvimento frontend da plataforma web/mobile da Infinity Saúde, servindo como guia de passagem de bastão e inventário de recursos implementados.

## 1. Ambiente e Comandos

O projeto foi construído utilizando **Next.js 14 (App Router)** com tipagem estrita em **TypeScript**, estilização avançada nativa via **Tailwind CSS + Variações CSS** e empacotamento Mobile-First via **CapacitorJS**.

### Principais Scripts
- Instalar dependências: `npm install`
- Rodar ambiente de desenvolvimento Web (Next.js): `npm run dev`
- Build de produção (Web): `npm run build`
- Sincronizar assets PWA com Capacitor (Mobile): `npx cap sync` ou `npm run build` e depois `npx cap sync`
- Abrir SDK nativo iOS (Requer Mac/Xcode): `npx cap open ios`
- Abrir SDK nativo Android (Requer Android Studio): `npx cap open android`

## 2. Visão Geral das Camadas (Arquitetura)

### Camada de Serviços (API) ✅
Todos os arquivos localizados em `src/lib/api/` foram configurados com um cliente Axios padronizado, controlando cookies (`access_token`, `refresh_token`), interceptors nativos de retry e error handlers.
- `client.ts`
- `auth.api.ts` e `patient-auth.api.ts`
- `patient.api.ts`
- `appointment.api.ts`
- `exam.api.ts` e `medical-record.api.ts`
- `prescription.api.ts` e `portal.api.ts`
- `financial.api.ts`

### Camada de Design System (Componentes) ✅
Baseado em Atomic Design, padronizado por `class-variance-authority` (CVA).
- **Atoms:** Button, Input, Textarea, Badge, Avatar, Skeleton, Spinner.
- **Molecules:** FormField, SearchField, StatCard, DateNavigator, Pagination, Alert.
- **Providers:** ToastProvider (100% nativo), AuthProvider, QueryProvider.
- **Organisms:** Elementos de contexto complexos (ex: Formulários completos, Headers, Listas).

## 3. Status das Rotas e Telas

| Rota | Módulo | Status | Descrição Contextual |
| :--- | :--- | :---: | :--- |
| `/` | Landing/Marketing | ✅ | Página premium, animações via Tailwind de alta fluidez. |
| `/app/clinic/login` | Autenticação Staff | ✅ | Layout de login staff com interceptação. |
| `/app/clinic/dashboard` | Dashboard Principal | ✅ | Métricas e Sidebar. |
| `/app/clinic/pacientes/*` | CRM Pacientes | ✅ | Listagem, busca e edição em formato de formulário com Zod. |
| `/app/clinic/agenda` | Agenda Médica | ✅ | Calendário, visualização de grades e encaixe. |
| `/app/clinic/prontuario/*` | Prontuário | ✅ | Auto-save, 3 colunas de contexto, anamnese e CID-10. |
| `/app/clinic/exames` | Exames Clínicos | ✅ | View e envio de Laudos simulados. |
| `/app/clinic/financeiro` | Financeiro | ✅ | Faturas, fluxo de caixa em cards. |
| `/onboarding` | Wizard de Config. | ✅ | Passo-a-passo complexo com Framer Motion (5 Steps). |
| `/app/clinic/configuracoes/*` | Ajustes e Planos | ✅ | Usuários, Clínica, Notificações Bot e Assinatura. |
| `/app/patient/inicio` | Portal do Paciente | ✅ | Dashboard do paciente. |
| `/app/patient/consultas/*` | Consultas Paciente| ✅ | Histórico e agendador em 3 Steps. |
| `/app/patient/aceitar-convite` | Token de Adesão | ✅ | Valida aceite de LGPD e criar senha. |

## 4. Pilares de Qualidade Empregados
- **Layout Responsivo:** Todas as telas adotam diretrizes "Mobile-First" escalando para `md:` e `lg:` com grids automáticos.
- **Temas e Acessibilidade:** Tratamentos CSS para `prefers-reduced-motion` e inputs com IDs mapeados (Acessibilidade mínima A/AA).
- **Erros e Loadings:** Skeleton screens customizados presentes em `/shared/loading-skeleton.tsx` e `error-boundary.tsx` envolvendo blocos falhos dinamicamente.

## 5. Próximos Passos (Tech Debt e Evoluções)
1. **Conexão Real de WebSockets:** Para atualizações da agenda e chat sem refetching (`polling`).
2. **Visualizador em Canvas de PDF:** Substituir os iframes de simulação de Laudos por integração a bibliotecas como `react-pdf`.
3. **Persistência Offline (Zustand/IndexedDB):** Para suportar a operação real dentro de áreas sem sinal via aplicativo PWA nativo (Android/iOS).
4. **Deploy Nativo:** Testes rigorosos no Android Studio / Xcode para release nas lojas da App Store/Google Play.
