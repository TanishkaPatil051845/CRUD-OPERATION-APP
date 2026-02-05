# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    # CRUD Operation (React + TypeScript + Vite)

    Repository: https://github.com/TanishkaPatil051845/CRUD-OPERATION-APP

    Live deployment: (https://crud-operation-a.netlify.app/)

    ## Overview

    This project is a small CRUD application built with React, TypeScript and Vite. It provides a user list, a form to add/update users, and a simple mock backend (`db.json`) for local development.

    ## Setup

    - Install dependencies:

    ```bash
    npm install
    ```

    - Run the app in development mode:

    ```bash
    npm run dev
    ```

    - Build for production:

    ```bash
    npm run build
    ```

    - Preview the production build locally:

    ```bash
    npm run preview
    ```

    ## Mock API (json-server)

    This repo includes `db.json` for a local mock API. To run `json-server` (if not installed globally):

    ```bash
    npm install -g json-server
    json-server --watch db.json --port 3001
    ```

    API base URL (local): `http://localhost:3001`

    Adjust `src/services/userService.ts` to point to a different port or backend as needed.

    ## Adding new fields to the form

    - Update the TypeScript type in `src/types/user.ts` to add the new field.
    - Add validation rules in `src/config/userSchema.ts` (this project uses a schema to validate inputs).
    - Update the form UI in `src/components/UserForm.tsx`:
      - Add a new input field with `name` matching the type property.
      - Hook it to the existing `useForm` hook so it participates in state and validation.
    - If the backend requires the field, update `db.json` initial entries and `src/services/userService.ts` payload handling.

    Example: to add `phone: string`:

    - `src/types/user.ts`: add `phone?: string`
    - `src/config/userSchema.ts`: add validation rule for `phone`
    - `src/components/UserForm.tsx`: add JSX for phone input and include it in form submit

    ## Assumptions & Design Decisions

    - Uses `json-server` for local development to keep backend simple and mockable.
    - Form state is handled by `src/hooks/useForm.ts` for reusability across components.
    - The app uses simple, unopinionated styles in `App.css` and `index.css`.
    - Accessibility: basic labels and inputs provided; more a11y improvements can be added.

    ## Deployment

    You can deploy this Vite app to Netlify, Vercel, or GitHub Pages. Typical steps for Vercel/Netlify:

    - Connect the GitHub repository to Vercel/Netlify.
    - Build command: `npm run build`
    - Publish directory: `dist`
    - If using the mock API, deploy a small server or use a hosted mock (e.g., jsonbin, mockapi) and update the API URL in `src/services/userService.ts`.

    Add the deployed URL above once available.

    ## Files of interest

    - `src/components/UserForm.tsx` — form UI
    - `src/components/UserList.tsx` — list and CRUD actions
    - `src/services/userService.ts` — API calls
    - `db.json` — mock backend data for `json-server`


    ## License

    This project does not include a license file. Add one if you plan to publish.
