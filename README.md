# NexusDash

[**Abrir demonstração**](https://crypto-three-drab.vercel.app) · [Código da aplicação](src) · [Dependências](package.json)

Painel de criptoativos desenvolvido por **Mateus Oliveira** com React, TypeScript, Vite e Tailwind CSS. A aplicação simula a gestão de usuários e saldos. Apenas o conversor consulta um serviço externo de cotações, a CoinGecko.

## Como explorar a demonstração

1. Entre com dados fictícios. A tela valida o formato do e-mail e exige uma senha de pelo menos seis caracteres. Não use credenciais reais.
2. Localize um usuário por nome ou e-mail. Compare a tabela no computador com os cartões no celular.
3. Registre um depósito simulado e confira o saldo. Tente sacar mais do que o disponível para observar a validação.
4. Faça uma conversão. O painel registra uma saída no ativo de origem e uma entrada no de destino.

## Como os dados circulam

| Parte | Comportamento |
| --- | --- |
| Painel | Exibe depósitos, saques, volume líquido em reais, saldos e movimentações recentes. |
| Estado | O `AppStoreProvider` usa a Context API para coordenar saldos e movimentações locais. |
| Conversor | Consulta a [CoinGecko](https://api.coingecko.com/api/v3/simple/price) e reaproveita cotações por 60 segundos. |
| Requisições | Aguarda uma pausa na digitação e cancela consultas pendentes com `AbortController`. |

O projeto não possui autenticação real, servidor próprio ou banco de dados. Nenhuma operação movimenta dinheiro.

## Execução local

Com Node.js e npm instalados, execute os comandos abaixo e abra o endereço indicado pelo Vite.

~~~bash
git clone https://github.com/mateusoliiveiira/nexus-dashboard.git
cd nexus-dashboard
npm install
npm run dev
~~~
