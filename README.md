# App Marketplace

Aplicativo mobile de **marketplace** desenvolvido com [Expo](https://expo.dev), React Native e um back-end em Python (FastAPI). No app, qualquer usuário pode **comprar** ou **vender** produtos: novos, em bom estado ou usados.

---

## Sobre o projeto

Este app funciona como uma vitrine digital completa e conectada a um banco de dados real. Qualquer pessoa cadastrada pode anunciar itens à venda, enviar fotos diretamente da câmera ou galeria, e navegar para comprar produtos anunciados por outros usuários ou lojas. O app possui um sistema de chat para que os usuários possam conversar e negociar entre si, através de mensagens ou propostas. Também é possível editar o seu perfil e destacar seus produtos, para que eles fiquem mais chamativos.

### Funcionalidades principais

- **Cadastro e Login de usuários**, integrado ao banco de dados PostgreSQL com segurança.
- **Esqueci minha senha**, para criar uma nova senha informando o e-mail da conta (sem código de confirmação).
- **Lojas**, com cadastro por CNPJ e telefone, página própria com os produtos e, quando verificadas, destaque na página inicial.
- **Contato com a loja**, ligando pelo telefone ou abrindo uma conversa no WhatsApp quando a loja informa que o número é WhatsApp.
- **Perfil do vendedor**, com todos os produtos anunciados por um cliente ou loja.
- **Foto de perfil** para vendedores e lojas, tirada na câmera ou escolhida da galeria.
- **Configurações da conta**, para alterar dados pessoais, endereço (com GPS) e senha. CPF e CNPJ não podem ser alterados.
- **Verificação de conta**, que concede o selo de verificado (aprovação automática, sem análise de documentos).
- **Localização por GPS**, que identifica cidade e estado, filtra os anúncios por cidade e abre o local no Google Maps ou no Waze.
- **Pausar e reativar anúncios**, que ficam ocultos para os outros usuários enquanto pausados.
- **Destacar anúncios** na página inicial, com pagamento simulado.
- **Favoritos**, com tela própria e a aba **Em Alta** com os 10 produtos mais favoritados.
- **Estoque e vendas**: o vendedor marca o anúncio como vendido ou, se tiver estoque, como esgotado.
- **Vitrine de produtos** (abas _Início_ / _Explorar_), listando os itens mais recentes da comunidade com preços e condições.
- **Anunciar, Editar e Excluir produtos**, permitindo que o usuário tire fotos na hora ou escolha da galeria.
- **Carrossel de Imagens**, com navegação fluida em anúncios com múltiplas fotos.
- **Chat entre usuários e lojas**, com mensagens, fotos da câmera ou galeria, aviso de mensagens não lidas e propostas que o vendedor pode aceitar ou recusar.
- **Perfil**, com os dados do usuário e acesso rápido à edição dos seus anúncios.

---

## Prototipação

O design das interfaces e o protótipo navegável foram desenvolvidos no Figma.

- [Design no Figma](https://www.figma.com/design/0KaGnQjmMEkVNbxsQuAolW/AppMarketplace?node-id=0-1&t=VtZD229jX1uTdb3x-1)
- [Protótipo Interativo](https://www.figma.com/proto/0KaGnQjmMEkVNbxsQuAolW/AppMarketplace?node-id=1-12&p=f&t=wTJApl87X1FWtnNJ-1&scaling=contain&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A12)

---

## Documentação e Diagramas

Abaixo estão os diagramas que ilustram a arquitetura e as principais interações do sistema:

**1. Diagrama de Casos de Uso**  
![Diagrama de Casos de Uso](/docs/DiagramaCasosDeUsoMarketplace.png)

**2. Diagrama de Classes**  
![Diagrama de Classes](/docs/DiagramaDeClasses.png)

---

## APK para Android

A versão mais recente do aplicativo para Android pode ser baixada pelo link abaixo:

- [Baixar APK - Última versão](https://github.com/JoseFernandoAvelino/projeto-marketplace/releases/latest)

---

## API

O back-end está hospedado e pode ser acessado pelo endereço:

- **URL da API:** https://projeto-marketplace-23o0.onrender.com/docs

---

## Como gerar o build Android

Para gerar uma nova versão do aplicativo Android utilizando o EAS Build, execute o comando:

```bash
npx eas-cli@latest build -p android --profile preview
```

---

## Estrutura do projeto

O projeto evoluiu para uma aplicação **Full-Stack**, estruturada da seguinte forma:

```text
projeto-marketplace/
├── backend/                  # Servidor, API e Banco de Dados (Python)
│   ├── app/                  # main.py, db.py e exceptions.py
│   │   ├── routes/           # Endpoints da API
│   │   ├── use_cases/        # Regras de negócio, um arquivo por caso de uso
│   │   ├── models/           # Consultas SQL
│   │   └── schemas/           # Validação dos dados de entrada
│   ├── uploads/              # Imagens dos anúncios salvas localmente
│   └── venv/                 # Ambiente virtual do Python
├── src/                      # Front-end Mobile (Expo/React Native)
│   ├── app/                  # Telas do app (Início, Anunciar, Editar, Produto Detalhes)
│   ├── components/            # Componentes reutilizáveis (CabeçalhoAba, Botões, Cards)
│   └── lib/                  # Lógica de conexão (api.ts com IP dinâmico)
├── assets/                    # Imagens e ícones estáticos do app
└── package.json               # Dependências JavaScript
```

---

## Como importar e rodar o projeto

Como o projeto agora possui servidor e banco de dados, você precisará rodar o back-end e o front-end simultaneamente.

### Pré-requisitos

| Ferramenta | Para que serve |
|---|---|
| **Node.js (LTS)** | Rodar o `npm` e iniciar o aplicativo Expo |
| **Python (3.8+)** | Rodar o servidor FastAPI do back-end |
| **PostgreSQL** | Banco de dados onde anúncios e usuários ficam salvos |
| **Git** | Baixar o projeto do repositório |
| **Expo Go** | Testar o app diretamente no seu celular físico |

### 1. Clonar o repositório

Abra o terminal e rode:

```bash
git clone https://github.com/JoseFernandoAvelino/projeto-marketplace.git
cd projeto-marketplace
```

### 2. Iniciar o Back-end (Servidor)

Abra um terminal, entre na pasta do back-end e ative o ambiente virtual:

```bash
cd backend
python -m venv venv
venv\Scripts\activate  # No Windows
# source venv/bin/activate # No Mac/Linux
```

Instale as dependências:

```bash
pip install -r requirements.txt
```

Configure o banco de dados e as imagens: copie `backend/.env.example` para `backend/.env` e preencha.

| Variável | O que colocar |
|---|---|
| `DATABASE_URL` | Conexão do PostgreSQL. No Supabase, use a opção **Session pooler** do botão **Connect**. |
| `SUPABASE_URL` | Endereço do projeto (`https://xxxx.supabase.co`). |
| `SUPABASE_SECRET_KEY` | Chave secreta (`sb_secret_...`). Nunca envie essa chave para o GitHub nem coloque no aplicativo. |

No Supabase, crie em **Storage** um bucket **público** chamado `fotos`. Sem as variáveis `SUPABASE_URL` e `SUPABASE_SECRET_KEY`, as imagens são salvas na pasta `backend/uploads`.

Crie as tabelas e os dados de exemplo apenas na primeira vez, pois `db_init.py` **apaga todos os dados**:

```bash
python db_init.py
python seed.py
```

Inicie o servidor:

```bash
uvicorn app.main:app --host 0.0.0.0 --port 3333
```

### 3. Iniciar o Front-end (Aplicativo)

Abra um **novo terminal** (mantenha o terminal do servidor aberto e rodando), volte para a pasta raiz do projeto e instale as bibliotecas mobile:

```bash
npm install
```

Inicie o aplicativo:

```bash
npx expo start
```

- **No celular (recomendado):** abra o app **Expo Go**, escaneie o QR code exibido no terminal. O seu celular e o computador precisam estar obrigatoriamente na **mesma rede Wi-Fi** para que as imagens e os produtos carreguem.

---

## Tecnologias utilizadas

**Front-end (Mobile):**

- [Expo](https://expo.dev) e [Expo Router](https://docs.expo.dev/router/introduction/)
- [React Native](https://reactnative.dev)
- [Tailwind CSS (NativeWind)](https://www.nativewind.dev/)
- [TypeScript](https://www.typescriptlang.org)

**Back-end:**

- [Python](https://www.python.org/) e [FastAPI](https://fastapi.tiangolo.com/)
- [PostgreSQL](https://www.postgresql.org/) + `psycopg` (Banco de dados relacional)
- [Uvicorn](https://www.uvicorn.org/)

---

## Autores

Projeto desenvolvido por:

- **José Fernando Avelino**
- **João Pedro de Holanda**
