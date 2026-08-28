# Portfolio_Rev02

[![CI](https://github.com/caiquefalacmg123-cyber/Portfolio_Rev02/actions/workflows/ci.yml/badge.svg)](https://github.com/caiquefalacmg123-cyber/Portfolio_Rev02/actions/workflows/ci.yml)

Portfólio profissional de **Caíque Barbosa Mano**, projetista mecânico. A interface apresenta trajetória profissional, competências técnicas, método de trabalho, formação e um espaço editorial reservado para projetos e cases reais.

## Stack

O projeto utiliza React, Vite, TypeScript, Tailwind CSS e componentes reutilizáveis. A direção visual “Oficina Editorial” combina papel marfim, azul de blueprint, laranja de inspeção e tipografia Space Grotesk com IBM Plex Sans.

## Desenvolvimento local

Requer Node.js 22 ou superior e pnpm 10. Instale as dependências e inicie o servidor de desenvolvimento:

```bash
pnpm install
pnpm dev
```

Para validar o projeto antes de abrir um pull request, execute:

```bash
pnpm check
pnpm build
```

O build gera os arquivos frontend em `dist/public` e o bundle do servidor em `dist/index.js`. Para executar a versão compilada localmente:

```bash
NODE_ENV=production PORT=3000 pnpm start
```

## Integração contínua

O workflow [`CI`](.github/workflows/ci.yml) é executado em cada push e também pode ser iniciado manualmente pela aba **Actions**. Ele instala as dependências com lockfile imutável, executa a checagem TypeScript com `pnpm check` e confirma o build de produção com `pnpm build`.

## Deploy

A versão publicada atualmente está disponível em [caiquefolio-drszdua7.manus.space](https://caiquefolio-drszdua7.manus.space). O projeto pode ser executado em qualquer ambiente Node.js compatível com o comando `pnpm start` após o build:

```bash
pnpm install --frozen-lockfile
pnpm build
NODE_ENV=production PORT=3000 pnpm start
```

Em um provedor de hospedagem, configure Node.js 22, use `pnpm install --frozen-lockfile` como etapa de instalação e `pnpm build && pnpm start` como comando de execução. O processo deve encaminhar a porta definida pela variável `PORT`.

## Conteúdo e assets

A seção de projetos permanece deliberadamente preparada para receber cases autorizados. Não foram incluídos projetos, clientes, métricas, depoimentos ou resultados não fornecidos pelo proprietário do portfólio. As imagens e o PDF do currículo utilizados na publicação são referenciados pelos caminhos de armazenamento da plataforma de publicação.

## Licença

Consulte o arquivo [LICENSE](LICENSE).
