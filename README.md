# 📱 Catálogo Interativo Mobile com Listagem de Produtos por Categoria

> **Projeto de Desenvolvimento Mobile (UniFECAF)** > Aplicação mobile responsiva em React Native para apresentação e consulta de catálogo de produtos por categorias, desenvolvida com Expo, Axios e Redux Toolkit.

---

## 📌 Sobre o Projeto

Este aplicativo foi desenvolvido como parte da avaliação prática da disciplina de **Mobile Development**. O objetivo principal é simular o fluxo real de uma e-commerce mobile, incluindo autenticação de usuário com persistência de estado temporária, consumo de API REST externa, exibição responsiva em grid de duas colunas, navegação por abas e visualização detalhada de produtos.

---

## 🚀 Tecnologias Utilizadas

O projeto foi construído utilizando as melhores práticas do ecossistema React Native:

- **[React Native](https://reactnative.dev/)**: Framework para desenvolvimento mobile multiplataforma.
- **[Expo](https://expo.dev/)** (`v51+` / Expo Router): Ecossistema e roteamento baseado em arquivos.
- **[TypeScript](https://www.typescriptlang.org/)**: Tipagem estática para maior segurança e integridade do código.
- **[Axios](https://axios-http.com/)**: Cliente HTTP para consumo de endpoints da API [DummyJSON](https://dummyjson.com/).
- **[Redux Toolkit](https://redux-toolkit.js.org/)**: Gerenciamento de estado global (sessão do usuário e autenticação).
- **[React Native Safe Area Context](https://github.com/th3rdwave/react-native-safe-area-context)**: Lidar com entalhes (*notches*) e bordas de dispositivos modernos.
- **[Expo Vector Icons / Ionicons](https://icons.expo.fyi/)**: Ícones vetoriais nativos para interface do usuário.

---

## ✨ Funcionalidades Principais

1. **🔑 Tela de Login e Autenticação:**
   - Interface idêntica ao protótipo no Figma.
   - Validação de campos obrigatórios (E-mail e Senha).
   - Recurso visual de ocultar/exibir senha.
   - Armazenamento temporário do e-mail do usuário no estado global do Redux Toolkit.

2. **🛍️ Catálogo de Produtos (Aba Masculina e Feminina):**
   - Consumo em tempo real dos endpoints de categorias da *DummyJSON*.
   - Exibição em **Grelha Responsiva de 2 Colunas** ajustável a qualquer resolução (`useWindowDimensions`).
   - Formatação e cálculo de preços com desconto em Reais (R$).
   - Indicador visual de carregamento (`ActivityIndicator`).

3. **📄 Tela de Detalhes do Produto:**
   - Captura dinâmica de parâmetros via Rota (`app/produto/[id].tsx`).
   - Consulta detalhada do produto selecionado na API.
   - Exibição de imagem em alta resolução, título, descrição, preço com desconto em destaque e botão de retorno.

4. **⚙️ Tela de Configurações e Logout:**
   - Exibição do e-mail armazenado na Store do Redux.
   - Funcionalidade de **Logout** que limpa a sessão e redireciona o usuário de volta para a Tela de Login de forma segura.

---

## 📁 Estrutura do Projeto

```text
catalogo-mobile/
├── app/                        # Roteamento pelo Expo Router
│   ├── (tabs)/                 # Grupo de rotas com Bottom Navigation
│   │   ├── _layout.tsx         # Configuração das abas inferiores
│   │   ├── home.tsx            # Tela principal com Header customizado (Masculino/Feminino)
│   │   └── configuracoes.tsx   # Tela de perfil/configurações e Logout
│   ├── produto/
│   │   └── [id].tsx            # Rota dinâmica de Detalhes do Produto
│   ├── _layout.tsx             # Root Layout (Provider do Redux Toolkit)
│   └── index.tsx               # Tela de Login (Rota Raiz /)
├── src/                        # Regras de Negócio e Componentes Reutilizáveis
│   ├── screens/                # Componentes visuais das listas de produtos
│   │   ├── masculino.tsx
│   │   └── feminino.tsx
│   ├── services/
│   │   └── api.ts              # Configuração do Axios (BaseURL DummyJSON)
│   └── store/                  # Estado Global (Redux Toolkit)
│       ├── index.ts            # Store centralizada
│       └── userSlice.ts        # Slice de autenticação de usuário
└── README.md