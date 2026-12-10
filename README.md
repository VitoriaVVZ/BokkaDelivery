# Bokka Delivery

Aplicação mobile de delivery de lanches desenvolvida em **React Native** com **Expo**, focada numa interface moderna em tema escuro (*Dark Mode*), navegação fluida entre ecrãs e componentização reutilizável.

---

## Ecrãs e Funcionalidades

* **Ecrã Inicial (`StartScreen`)**: Autenticação de utilizadores com campos de e-mail e palavra-passe, recuperação de acesso e redirecionamento para registo.
* **Criar Conta (`LoginScreen`)**: Formulário completo de cadastro (nome, e-mail, telemóvel/WhatsApp, palavra-passe com visualização opcional e aceitação de termos).
* **Início (`HomeScreen`)**: Exibição de morada de entrega, carrossel horizontal de promoções, filtro rápido por categorias e grelha de restaurantes parceiros com avaliação, tempo e taxa de entrega.
* **Catálogo de Produtos (`ProductScreen`)**: Pesquisa em tempo real por produto ou restaurante, filtros dinâmicos por categoria (*Todos, Lanches, Pizzas, Combos, Bebidas*) e grelha de itens.
* **Detalhes do Produto (`ProductDetailScreen`)**: Visualização do lanche, avaliação, descrição completa, seleção interativa de adicionais com cálculo automático do valor total e opção de favoritar.

---

## Tecnologias Utilizadas

* [React Native](https://reactnative.dev/)
* [Expo](https://expo.dev/)
* [React Navigation](https://reactnavigation.org/) (`@react-navigation/native` & `@react-navigation/native-stack`)
* [Expo Vector Icons](https://docs.expo.dev/guides/icons/) (`Feather`, `FontAwesome`, `MaterialCommunityIcons`)

---

## Estrutura de Pastas

```text
BokkaDelivery/
├── App.js
├── package.json
└── src/
    ├── assets/
    │   └── images/          # Logótipo, ícones de restaurantes e fotos dos produtos
    ├── components/
    │   ├── AddressHeader/   # Cabeçalho com morada de entrega
    │   ├── ButtonPrimary/   # Botão principal reutilizável
    │   ├── CategoryItem/    # Ícone e rótulo de categoria
    │   ├── ProductCard/     # Cartão de produto para grelha
    │   ├── PromoCard/       # Cartão horizontal de promoções
    │   └── RestaurantCard/  # Cartão de restaurante parceiro
    ├── routes/
    │   └── index.js         # Configuração das rotas (Stack Navigator)
    ├── screens/
    │   ├── HomeScreen/
    │   ├── LoginScreen/
    │   ├── ProductDetailScreen/
    │   ├── ProductScreen/
    │   └── StartScreen/
    └── themes/
        └── colors.js        # Paleta de cores centralizada do tema
