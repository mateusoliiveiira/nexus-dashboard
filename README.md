# 🚀 NexusDash – Crypto Dashboard

Mini painel administrativo (Dashboard) para gestão de usuários e movimentações financeiras em uma plataforma de criptoativos.

Projeto desenvolvido com foco em:

- Interface moderna e consistente  
- Arquitetura organizada  
- Boas práticas com React + TypeScript  
- Separação clara entre mock local e API real  

---

# 📌 Visão Geral

O **NexusDash** é um dashboard que simula uma plataforma de criptomoedas, permitindo:

- Login com validação
- Visualização de métricas financeiras
- Gestão de usuários
- Depósitos
- Saques
- Conversões entre ativos (utilizando API real da CoinGecko)

---

# 🧱 Stack Tecnológica

- **React + Vite**
- **TypeScript**
- **TailwindCSS**
- **CoinGecko API**
- **Context API (React)**


---

# 🔐 Tela de Login

Validações implementadas:

- Email obrigatório  
- Formato válido de email  
- Senha obrigatória  
- Mínimo de 6 caracteres  

Não possui autenticação real (mock), apenas redirecionamento para `/home`.

---

# 📊 Dashboard (Home)

Exibe:

- Total depositado  
- Total sacado  
- Volume líquido em BRL  
- Usuários ativos  
- Últimas movimentações  
- Saldos por ativo  

Conversões aparecem como:

- Conversão (Entrada)  
- Conversão (Saída)  

---

# 👥 Página de Usuários

Funcionalidades:

- Busca por nome ou email  
- Filtro por status  
- Paginação  
- Cards estatísticos  
- Tabela no desktop  
- Cards no mobile  

Status disponíveis:

- ACTIVE (Ativo)  
- PENDING (Pendente)  
- BLOCKED (Bloqueado)  

---

# 💳 Depósito

Permite registrar:

- Usuário  
- Ativo  
- Valor  
- Observação opcional  

Validações:

- Usuário obrigatório  
- Valor maior que zero  

---

# 🏦 Saque

Valida:

- Saldo suficiente  
- Usuário obrigatório  
- Valor válido  

---

# 🔁 Conversão (API Real)

A tela de conversão utiliza a API da CoinGecko:

https://api.coingecko.com/api/v3/simple/price

Características:

- Cotação em tempo real  
- Cache de 60 segundos  
- Debounce para evitar múltiplas requisições  
- AbortController para controle de chamadas  

Cada conversão gera:

- 1 movimentação de saída  
- 1 movimentação de entrada  

---

# 🧠 Gerenciamento de Estado

O estado global é controlado via `AppStoreProvider`.

Responsável por:

- movements  
- balances  
- deposit()  
- withdraw()  
- convert()  

Os saldos são recalculados automaticamente a cada movimentação.

---

# 🎨 Design System

- Layout responsivo (mobile-first)  
- Rounded-3xl  
- Sombras suaves  
- Indicadores visuais por status  
- Números com `tabular-nums`  
- UI consistente entre telas  

---

# ▶️ Como Rodar o Projeto

### 1️⃣ Clonar o repositório

---

# 🔐 Tela de Login

Validações implementadas:

- Email obrigatório  
- Formato válido de email  
- Senha obrigatória  
- Mínimo de 6 caracteres  

Não possui autenticação real (mock), apenas redirecionamento para `/home`.

---

# 📊 Dashboard (Home)

Exibe:

- Total depositado  
- Total sacado  
- Volume líquido em BRL  
- Usuários ativos  
- Últimas movimentações  
- Saldos por ativo  

Conversões aparecem como:

- Conversão (Entrada)  
- Conversão (Saída)  

---

# 👥 Página de Usuários

Funcionalidades:

- Busca por nome ou email  
- Filtro por status  
- Paginação  
- Cards estatísticos  
- Tabela no desktop  
- Cards no mobile  

Status disponíveis:

- ACTIVE (Ativo)  
- PENDING (Pendente)  
- BLOCKED (Bloqueado)  

---

# 💳 Depósito

Permite registrar:

- Usuário  
- Ativo  
- Valor  
- Observação opcional  

Validações:

- Usuário obrigatório  
- Valor maior que zero  

---

# 🏦 Saque

Valida:

- Saldo suficiente  
- Usuário obrigatório  
- Valor válido  

---

# 🔁 Conversão (API Real)

A tela de conversão utiliza a API da CoinGecko:

https://api.coingecko.com/api/v3/simple/price

Características:

- Cotação em tempo real  
- Cache de 60 segundos  
- Debounce para evitar múltiplas requisições  
- AbortController para controle de chamadas  

Cada conversão gera:

- 1 movimentação de saída  
- 1 movimentação de entrada  

---

# 🧠 Gerenciamento de Estado

O estado global é controlado via `AppStoreProvider`.

Responsável por:

- movements  
- balances  
- deposit()  
- withdraw()  
- convert()  

Os saldos são recalculados automaticamente a cada movimentação.

---

# 🎨 Design System

- Layout responsivo (mobile-first)  
- Rounded-3xl  
- Sombras suaves  
- Indicadores visuais por status  
- Números com `tabular-nums`  
- UI consistente entre telas  

---

# ▶️ Como Rodar o Projeto

### 1️⃣ Clonar o repositório
git clone https://github.com/seu-usuario/nexusdash.git

### 2️⃣ Instalar dependências

npm install

### 3️⃣ Rodar em desenvolvimento

npm run dev

---

# 📌 Regras do Projeto

- Apenas a tela “Conversão” utiliza API real  
- Todas as outras telas usam mock local  
- Não utiliza backend  
- Não possui banco de dados  

---

# 🚀 Melhorias Futuras

- Autenticação real com JWT  
- Backend com Node / Spring / PHP  
- Banco de dados PostgreSQL  
- Dashboard com gráficos  
- Dark mode  
- Controle de permissões (admin/user)  
- Upload de avatar  

---

# 👨‍💻 Autor

Desenvolvido por **Mateus Oliveira**  
Projeto para portfólio profissional.