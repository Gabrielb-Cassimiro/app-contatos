# App Contatos

Aplicação mobile de gerenciamento de contatos desenvolvida com React Native e Expo, consumindo a API JSONPlaceholder e utilizando Supabase como banco de dados.

## 👨‍💻 Autor

Gabriel Cassimiro

## 🚀 Tecnologias

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [Expo Router](https://expo.github.io/router/)
- [Supabase](https://supabase.com/)
- [JSONPlaceholder API](https://jsonplaceholder.typicode.com/)
- TypeScript

## 📁 Estrutura de Pastas
app-contatos/
├── src/
│   ├── app/
│   │   ├── _layout.tsx        # Layout raiz com navegação Stack
│   │   ├── index.tsx          # Rota principal
│   │   └── add-contact.tsx    # Rota de adicionar contato
│   ├── screens/
│   │   ├── HomeScreen.tsx     # Tela de listagem de contatos
│   │   └── AddContactScreen.tsx # Tela de cadastro de contato
│   ├── components/
│   │   └── ContactCard.tsx    # Componente reutilizável de card
│   └── lib/
│       └── supabase.ts        # Configuração do cliente Supabase
├── app.json
├── package.json
└── README.md

## ⚙️ Funcionalidades

- Listagem de contatos consumindo a API REST JSONPlaceholder
- Cadastro de novos contatos salvos no Supabase
- Exibição unificada de contatos da API e do banco de dados

## 🛠️ Como rodar localmente

### Pré-requisitos

- Node.js 20+
- npm
- Expo Go instalado no celular (opcional)

### Passos

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd app-contatos
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis do Supabase em `src/lib/supabase.ts`:
```ts
const SUPABASE_URL = "sua_url_aqui";
const SUPABASE_ANON_KEY = "sua_chave_anon_aqui";
```

4. Inicie o projeto:
```bash
npx expo start
```

## 🗄️ Banco de Dados

Tabela `contacts` no Supabase:

| Coluna | Tipo |
|--------|------|
| id | int8 (PK) |
| name | text |
| email | text |
| created_at | timestamptz |

## 📦 Build de Produção

```bash
npx expo start
```