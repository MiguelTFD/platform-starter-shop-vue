# Vue 3 + TypeScript + Vite

This template should help get you started developing with Vue 3 and TypeScript in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about the recommended Project Setup and IDE Support in the [Vue Docs TypeScript Guide](https://vuejs.org/guide/typescript/overview.html#project-setup).

# Project Structure

```sh
shop/
├── public/
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── styles/
│   │       └── base.css
│   │
│   ├── core/                            # Technical infrastructure (same idea as ERP)
│   │   ├── http/
│   │   │   ├── httpClient.ts            # Axios instance + interceptors (points to PHP API)
│   │   │   └── apiEndpoints.ts          # Central endpoint dictionary for the shop
│   │   ├── query/
│   │   │   └── queryClient.ts           # Vue Query client configuration
│   │   ├── theme/
│   │   │   └── preset.ts                # primevue theme configuration
│   │   └── error/
│   │       └── errorHandler.ts
│   │
│   ├── features/                        # E-commerce business modules
│   │   ├── auth/                        # Customer authentication
│   │   │   ├── api/
│   │   │   ├── schemas/                 # LoginSchema, RegisterSchema
│   │   │   ├── composables/             # useLoginMutation, useAuthQuery
│   │   │   ├── components/              # LoginForm, RegisterForm
│   │   │   └── views/                   # LoginView, RegisterView, ProfileView
│   │   │
│   │   ├── products/                    # Product catalog
│   │   │   ├── api/
│   │   │   ├── schemas/                 # ProductSchema (if you need to validate responses)
│   │   │   ├── composables/             # useProductsQuery, useProductDetail
│   │   │   ├── components/              # ProductCard, ProductGrid, ProductFilters
│   │   │   └── views/                   # ProductListView, ProductDetailView
│   │   │
│   │   ├── cart/                        # Shopping cart
│   │   │   ├── api/                     # Calls to sync cart with server (optional)
│   │   │   ├── schemas/                 # CartItemSchema
│   │   │   ├── composables/             # useCart (wraps Pinia + API)
│   │   │   ├── components/              # MiniCart, CartItem, CartSummary
│   │   │   └── views/                   # CartView
│   │   │
│   │   ├── checkout/                    # Checkout flow
│   │   │   ├── api/
│   │   │   ├── schemas/                 # AddressSchema, PaymentSchema
│   │   │   ├── composables/             # useCheckoutMutation
│   │   │   ├── components/              # AddressForm, PaymentForm, OrderSummary
│   │   │   └── views/                   # CheckoutView, OrderConfirmationView
│   │   │
│   │   └── orders/                      # Customer order history
│   │       ├── api/
│   │       ├── schemas/
│   │       ├── composables/             # useOrdersQuery, useOrderDetail
│   │       ├── components/              # OrderList, OrderCard
│   │       └── views/                   # OrdersView, OrderDetailView
│   │
│   ├── shared/                          # Framework-agnostic reusable code
│   │   ├── components/                  # Generic UI components (BaseButton, BaseModal)
│   │   │   └── ui/
│   │   ├── composables/                 # useMediaQuery, useLocalStorage, etc.
│   │   └── utils/                       # formatCurrency, parseDate, etc.
│   │
│   ├── layouts/                         # Page wrappers
│   │   ├── DefaultLayout.vue            # Header (logo, search, mini-cart) + footer + <router-view>
│   │   └── AuthLayout.vue               # Centered layout for login/registration
│   │
│   ├── stores/                          # Global Pinia stores (cross-cutting only)
│   │   ├── cartStore.ts                 # Cart state (used in header, cart, checkout)
│   │   └── themeStore.ts                # Dark/light mode (optional)
│   │
│   ├── router/
│   │   ├── index.ts                     # Public shop routes
│   │   └── guards.ts                    # Auth guards for checkout/orders
│   │
│   ├── App.vue
│   └── main.ts
│
├── tests/
│   ├── unit/
│   └── e2e/                             # Cypress/Playwright tests for purchase flows
│
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── package.json
```
