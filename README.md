# Vue3 Starter

A boilerplate for Vue3 + TS + Vite SPAs.

## Features

- Vue3 + Vite + TypeScript
- Vue Router
- VueUse
- TailwindCSS v4
- Form Validation w/ [Regle](https://reglejs.dev/)
- Icons w/ Iconify
- Hooks w/ Husky
- Unit Tests w/ Vitest
- ESLint + Prettier
- Group by Feature folder structure
- Localization w/ [Fluent](https://projectfluent.org/)

## Examples Included

- Login Form
- Simple Base Components
- Composables
- Layouts
- Theme Switcher
- Router Nav Guard
- 404 Page
- Environment Variables
- Language Switcher

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + the extensions this workspace recommends:

- [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur)
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need the [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) extension to make the TypeScript language service aware of `.vue` types.

## Theming

Colors and other design tokens live in [`src/assets/styles/themes`](./src/assets/styles/themes). Every variable inside an `@theme` block gets its own utilities, so `--color-brand-main` gives you `bg-brand-main`, `text-brand-main/50`, and so on.

To use `@apply` in an SFC, reference the stylesheet and leave out the `lang` attribute, otherwise Tailwind won't process the block:

```vue
<style scoped>
@reference '@/assets/styles/global.css';

button {
  @apply bg-brand-main;
}
</style>
```

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

Requires [pnpm](https://pnpm.io/installation) and Node.js 22.22.2+, 24.15+, or 26+.

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Type-Check, Compile and Minify for Production

```sh
pnpm build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
pnpm test:unit
```

Tests live in a `__tests__` folder next to the code they cover.

### Lint with [ESLint](https://eslint.org/)

```sh
pnpm lint
```

This fixes what it can. Use `pnpm lint:check` to only report problems, which is what CI runs.

## Contributing

If something is unclear, confusing, or needs to be refactored, please let me know. Pull requests are always welcome but do consider the opinionated nature of this project. Please open an issue before submitting a pull request.
