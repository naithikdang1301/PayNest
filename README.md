# PayNest (React)

Student-focused finance manager — expenses, budget, savings goals. Built with **React + Vite** (beginner level, no extra libraries).

## Run
```
npm install
npm run dev
```
Open the link shown in the terminal (usually http://localhost:5173).

## Evaluation topics -> where used
| Topic | Where |
|---|---|
| `useState()` | Har page: forms, filters, modals, slider (`Home`, `Expenses`, `Savings`...) |
| `useEffect()` | `useLocalStorage.js` (auto-save), `Home` (slider timer + cleanup), `Dashboard` (tip load), `Budget` (month change), `App` (page title), `AppContext` (theme) |
| `useRef()` | `Login` (auto-focus email), `Expenses` (focus amount box), `Profile` (hidden file input) |
| `useContext()` | `AppContext.jsx` - user, theme, page navigation, `money()`; used in every page via `useApp()` |
| Images through an Array | `Home` (slider), `About` (gallery) - `IMAGES.map(...)`; also features/steps/links arrays |
| Promise | `api.js` - `loginRequest` (`.then/.catch`, Login), `sendMessage` (`async/await`, Contact), `getTip` (Dashboard) |

## Structure
```
src/
  main.jsx            entry
  App.jsx             page switcher
  AppContext.jsx      useContext (global data)
  useLocalStorage.js  small custom hook
  api.js              Promises (fake server)
  constants.js        categories, helpers
  components/         Navbar, Footer, Captcha, Bar
  pages/              Home, Login, Signup, Dashboard, Expenses,
                      Budget, Savings, Profile, About, Contact
  index.css           all styling (dark + light theme)
```
Data is stored in the browser (`localStorage`), per user.

## GitHub Pages par deploy
```
npm run deploy
```
Ye pehle `build` banata hai, phir `dist` folder ko `gh-pages` branch par daal deta hai.
GitHub repo > Settings > Pages mein Source = "Deploy from a branch", Branch = `gh-pages` / `(root)` select karo.

Note: `vite.config.js` mein `base: "/PayNest/"` repo ke naam se exactly match hona chahiye.
Images ke path `images/...` likhe hain (aage `/` nahi), taaki localhost aur GitHub dono par chalein.
