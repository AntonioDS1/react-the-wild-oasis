<a id="readme-top"></a>

<!-- PROJECT SHIELDS -->

![Stars](https://img.shields.io/github/stars/AntonioDS1/react-the-wild-oasis?style=for-the-badge)
![Forks](https://img.shields.io/github/forks/AntonioDS1/react-the-wild-oasis?style=for-the-badge)
![Issues](https://img.shields.io/github/issues/AntonioDS1/react-the-wild-oasis?style=for-the-badge)

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://the-wild-oasis-antoniods1.netlify.app/bookings?status=all&page=1">
    <img src="public/logo-light.png" alt="The Wild Oasis Logo" width="220">
  </a>

  <h3 align="center">The Wild Oasis – Hotel Management Dashboard</h3>

  <p align="center">
    Applicazione gestionale interna per un hotel di cabine di lusso: prenotazioni, cabine, check-in/check-out, statistiche e utenti, costruita con React, React Query, React Router e Supabase.
    <br /><br />
    🌐 <a href="https://the-wild-oasis-antoniods1.netlify.app/bookings?status=all&page=1"><strong>Demo su Netlify »</strong></a>
    &nbsp;·&nbsp;
    ▲ <a href="https://react-the-wild-oasis-eight.vercel.app/"><strong>Demo su Vercel »</strong></a>
    <br /><br />
    <a href="https://github.com/AntonioDS1/react-the-wild-oasis/issues">Segnala Bug</a>
    ·
    <a href="https://github.com/AntonioDS1/react-the-wild-oasis/issues">Richiedi Funzionalità</a>
  </p>
</div>

---

## 📑 Indice

1. [Overview](#️-overview)
2. [Built With](#-built-with)
3. [Architettura](#-architettura)
4. [Routing con React Router](#-routing-con-react-router)
5. [Stato remoto con React Query](#-stato-remoto-con-react-query)
6. [Prenotazioni (Bookings)](#-prenotazioni-bookings)
7. [Cabine (Cabins)](#-cabine-cabins)
8. [Check-in e Check-out](#-check-in-e-check-out)
9. [Dashboard](#-dashboard)
10. [Autenticazione e Utenti](#-autenticazione-e-utenti)
11. [Impostazioni](#️-impostazioni)
12. [Componenti UI riutilizzabili](#-componenti-ui-riutilizzabili)
13. [Getting Started](#-getting-started)
14. [Contact](#-contact)

---

## 🏛️ Overview

**The Wild Oasis** è una dashboard per lo staff di un hotel che permette di:

- ✔️ Visualizzare, filtrare, ordinare e paginare le **prenotazioni**
- ✔️ Creare, modificare ed eliminare prenotazioni tramite **form modali**
- ✔️ Gestire le **cabine** (CRUD completo con upload immagini su Supabase Storage)
- ✔️ Effettuare **check-in** (con colazione opzionale) e **check-out** degli ospiti
- ✔️ Consultare una **dashboard** con statistiche, grafici e attività del giorno
- ✔️ Creare nuovi **utenti staff** e aggiornare il proprio account (nome, avatar, password)
- ✔️ Modificare le **impostazioni** globali dell'hotel
- ✔️ Usare la **dark mode**, salvata in `localStorage`

Tutto lo stato remoto è gestito da **TanStack React Query**, lo stato dell'interfaccia (filtri, ordinamento, pagina) vive nell'**URL** grazie a **React Router**, e il backend è interamente **Supabase** (database Postgres, Auth, Storage e funzioni RPC).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 🧱 Built With

| Libreria                   | Uso nel progetto                                                 |
| -------------------------- | ---------------------------------------------------------------- |
| **React 19**               | UI, Context API (`use`, `createContext`), portals                |
| **Vite**                   | Dev server e build                                               |
| **React Router 8**         | `createBrowserRouter`, route lazy, route protette, search params |
| **TanStack React Query 5** | Fetching, caching, mutation, invalidazione, prefetch             |
| **Supabase**               | Database, autenticazione, storage immagini, funzioni RPC         |
| **React Hook Form**        | Validazione e gestione dei form                                  |
| **react-datepicker**       | Selezione date nel form prenotazioni                             |
| **styled-components**      | Stili dei componenti e tema chiaro/scuro                         |
| **Recharts**               | Grafici della dashboard                                          |
| **date-fns**               | Calcoli e formattazione delle date                               |
| **react-hot-toast**        | Notifiche di successo/errore                                     |
| **react-error-boundary**   | Gestione degli errori a livello di app                           |
| **Oxlint**                 | Linting                                                          |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 🗂️ Architettura

Il codice è organizzato **per feature**: ogni funzionalità ha i suoi componenti e i suoi custom hook, che parlano con Supabase solo attraverso il livello `services`.

```
src/
├── App.jsx               # QueryClientProvider, RouterProvider, Toaster, DarkModeProvider
├── main.jsx              # ErrorBoundary globale
├── Routes/               # Definizione delle route, layout e router
├── Contexts/             # DarkModeProvider
├── services/             # Chiamate a Supabase (apiBookings, apiCabins, apiAuth, apiSettings…)
├── features/
│   ├── bookings/         # Tabella, righe, dettaglio, form modale + hook React Query
│   ├── cabins/           # Tabella, righe, form modale + hook React Query
│   ├── check-in-out/     # Check-in, attività del giorno
│   ├── dashboard/        # Statistiche, grafici, filtri per periodo
│   ├── authentication/   # Login, logout, signup, aggiornamento utente
│   └── settings/         # Impostazioni hotel
├── hooks/                # useURL, useMoveBack, useOutsideClick, useLocalStorageState
├── ui/                   # Compound components (Modal, Menus, Table), Filter, SortBy, Pagination…
├── pages/                # Una pagina per ogni route
└── utils/                # Costanti (PAGE_SIZE, INACTIVITY_LIMIT) e helper
```

Il flusso dei dati segue sempre lo stesso schema:

```mermaid
flowchart LR
    URL["URL<br/>?status=…&sort=…&page=…"] -->|useSearchParams / useURL| Hook
    Comp["Componente<br/>(Table, Form, Row)"] --> Hook["Custom hook<br/>useQuery / useMutation"]
    Hook --> Service["services/api*.js"]
    Service --> Supabase[("Supabase<br/>DB · Auth · Storage · RPC")]
    Hook -->|onSuccess: invalidateQueries| Cache["Cache React Query"]
    Cache -->|re-render| Comp
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 🧭 Routing con React Router

Il router è creato in [`src/Routes/AppRouter.jsx`](src/Routes/AppRouter.jsx) con `createBrowserRouter`, mentre l'albero delle route è in [`src/Routes/routes.jsx`](src/Routes/routes.jsx).

| Route                  | Pagina         | Descrizione                                                      |
| ---------------------- | -------------- | ---------------------------------------------------------------- |
| `/`                    | —              | Redirect a `/dashboard` con `<Navigate replace />`               |
| `/dashboard`           | `Dashboard`    | Statistiche, grafici e attività di oggi                          |
| `/bookings`            | `Bookings`     | Tabella delle prenotazioni con filtro, ordinamento e paginazione |
| `/bookings/:bookingId` | `Booking`      | Dettaglio della singola prenotazione                             |
| `/checkin/:bookingId`  | `Checkin`      | Procedura di check-in                                            |
| `/cabins`              | `Cabins`       | Tabella delle cabine                                             |
| `/users`               | `Users`        | Creazione di un nuovo utente staff                               |
| `/settings`            | `Settings`     | Impostazioni dell'hotel                                          |
| `/account`             | `Account`      | Aggiornamento dati e password dell'utente                        |
| `/login`               | `Login`        | Pagina pubblica di accesso                                       |
| `*`                    | `PageNotFound` | Pagina 404                                                       |

Caratteristiche principali:

- **Route protette** – tutte le route interne sono figlie di [`ProtectedRoute`](src/ui/ProtectedRoute.jsx), che usa `useUser()` (React Query) per verificare la sessione: se l'utente non è autenticato fa `navigate("/login", { replace: true })`, altrimenti renderizza l'`<Outlet />`. Gestisce anche il **logout automatico per inattività** dopo `INACTIVITY_LIMIT` (15 minuti), azzerando il timer a ogni evento di mouse, tastiera, scroll o touch.
- **Layout annidato** – [`AppLayout`](src/Routes/AppLayout.jsx) contiene `Header`, `Sidebar` e un `<Outlet />` dove vengono renderizzate le pagine.
- **Code splitting** – ogni pagina è caricata con la proprietà `lazy` della route (`import()` dinamico), con `HydrateFallback` che mostra uno `Spinner` durante il caricamento.
- **Gestione errori** – ogni ramo ha un `errorElement` (`RouteError`) che usa `useRouteError` e `isRouteErrorResponse` per mostrare il componente `ErrorFallback`.
- **Navigazione** – [`MainNav`](src/ui/MainNav.jsx) usa `NavLink` (che applica automaticamente la classe `active`), mentre l'hook [`useMoveBack`](src/hooks/useMoveBack.js) usa `useNavigate()` per tornare indietro con `navigate(-1)`.
- **Stato nell'URL** – filtri, ordinamento e pagina sono salvati nei **search params**, così ogni vista della tabella è condivisibile tramite link (es. `/bookings?status=all&page=1`). L'hook [`useURL`](src/hooks/useURL.js) incapsula `useSearchParams` esponendo `getFromUrl(key)` e `storeInUrl(key, value)`.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 🔄 Stato remoto con React Query

In [`App.jsx`](src/App.jsx) viene creato un unico `QueryClient` (con `staleTime: 0`, quindi i dati vengono sempre rivalidati) e l'app è avvolta in `QueryClientProvider`. Sono incluse anche le **React Query Devtools**.

Ogni interazione con Supabase passa da un custom hook che usa:

- **`useQuery`** per leggere i dati, con una `queryKey` che contiene tutti i parametri da cui dipende la richiesta (filtro, ordinamento, pagina, id…). Quando l'URL cambia, cambia la chiave e React Query esegue automaticamente un nuovo fetch, oppure restituisce subito i dati dalla cache.
- **`useMutation`** per scrivere i dati. In `onSuccess` mostra un toast e **invalida le query** coinvolte, così le tabelle si aggiornano da sole senza ricaricare la pagina; in `onError` mostra il messaggio d'errore.
- **`useQueryClient`** per accedere alla cache: invalidazione, `setQueryData` (per l'utente dopo login/logout) e **prefetch** delle pagine adiacenti.

Riepilogo degli hook:

| Hook                | Tipo     | `queryKey` / effetto sulla cache                                       | Service Supabase              |
| ------------------- | -------- | ---------------------------------------------------------------------- | ----------------------------- |
| `useBookings`       | query    | `["bookings", filter, sortBy, page]` + prefetch pagine `page ± 1`      | `getBookings`                 |
| `useBooking`        | query    | `["booking", bookingId]` (da `useParams`)                              | `getBooking`                  |
| `useCreateBooking`  | mutation | invalida le query attive                                               | RPC `create_booking`          |
| `useEditBooking`    | mutation | invalida le query attive                                               | RPC `update_booking`          |
| `useDeleteBooking`  | mutation | invalida le query attive                                               | RPC `delete_booking`          |
| `useCheckin`        | mutation | invalida le query attive, poi `navigate("/")`                          | RPC `update_booking`          |
| `useCheckout`       | mutation | invalida le query attive                                               | RPC `update_booking`          |
| `useCabins`         | query    | `["cabins", filter, sortBy]`                                           | `getCabins`                   |
| `useCreateCabin`    | mutation | invalida `["cabins"]`                                                  | `createEditCabin` + Storage   |
| `useEditCabin`      | mutation | invalida `["cabins"]`                                                  | `createEditCabin` + Storage   |
| `useDeleteCabin`    | mutation | invalida `["cabins"]`                                                  | `deleteCabin`                 |
| `useRecentBookings` | query    | `["recentBookings", …]` (da `?last=`)                                  | `getBookingsAfterDate`        |
| `useRecentStays`    | query    | `["recentStays", …]` (da `?last=`)                                     | `getStaysAfterDate`           |
| `useTodayActivity`  | query    | `["todayActivity"]`                                                    | `getStaysTodayActivity`       |
| `useSettings`       | query    | `["settings"]`                                                         | `getSettings`                 |
| `useEditSetting`    | mutation | invalida `["settings"]`                                                | `updateSetting`               |
| `useUser`           | query    | `["user"]`                                                             | `getCurrentUser`              |
| `useLogin`          | mutation | `setQueryData(["user"])`, invalida le attive, `navigate("/dashboard")` | `signInWithPassword`          |
| `useLogout`         | mutation | `setQueryData(["user"], null)`, `navigate("/login")`                   | `signOut`                     |
| `useSignup`         | mutation | invalida `["users"]`                                                   | `signUp`                      |
| `useUpdateUser`     | mutation | `setQueryData(["user"])`                                               | `updateUser` + Storage avatar |

> Le mutation sulle prenotazioni usano `invalidateQueries({ type: "active" })`: una prenotazione compare contemporaneamente nella tabella, nel dettaglio, nella dashboard e nelle attività di oggi, quindi vengono rivalidate tutte le query attualmente montate.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 📅 Prenotazioni (Bookings)

La pagina [`Bookings`](src/pages/Bookings.jsx) è composta da tre parti: `BookingTableOpe` (filtri e ordinamento), `BookingTable` (tabella paginata) e `AssignBooking` (pulsante che apre il form modale).

### `BookingTableOpe` – filtro e ordinamento nell'URL

Usa i componenti generici `Filter` e `SortBy`:

- `Filter filterField="status"` scrive `?status=checked-out | checked-in | unconfirmed | all` con `setSearchParams` e **riporta `page` a 1** a ogni cambio, per non finire su una pagina vuota.
- `SortBy` scrive `?sort=start_date-desc | total_price-asc | …` tramite `useURL().storeInUrl`.

### `useBookings` – filtraggio, ordinamento e paginazione lato server

L'hook legge i parametri dall'URL con `useURL().getFromUrl` e li trasforma in oggetti per l'API:

```js
const filter =
  !filterValue || filterValue === "all"
    ? null
    : { field: "status", value: filterValue };
const [field, direction] = (getFromUrl("sort") || "start_date-asc").split("-");
const page = Number(getFromUrl("page") || 1);

useQuery({
  queryKey: ["bookings", filter, sortBy, page],
  queryFn: () => getBookings({ filter, sortBy, page }),
});
```

In [`apiBookings.getBookings`](src/services/apiBookings.js) la query Supabase viene costruita in modo dinamico: `.eq()` per il filtro, `.order()` per l'ordinamento e `.range(from, to)` per la pagina (`PAGE_SIZE = 10`). Con `{ count: "exact" }` Supabase restituisce anche il numero totale di righe, usato per calcolare il numero di pagine. La `select` include le tabelle collegate tramite foreign key (`Guests`, `Cabins`).

Dopo il fetch, l'hook fa il **prefetch** della pagina precedente e di quella successiva con la stessa chiave, così la navigazione tra le pagine è istantanea.

### `BookingTable` e `Pagination`

`BookingTable` gestisce gli stati `isPending` (Spinner), `isError` e lista vuota (`Empty`), poi usa il compound component `Table` con la render prop `Table.Body render={(booking) => <BookingRow … />}`. Nel `Table.Footer` c'è `Pagination`, che legge `?page` dall'URL, mostra "Showing X to Y of N results" e aggiorna la pagina con `storeInUrl("page", …)`: il cambio di URL cambia la `queryKey` e scatena il nuovo fetch.

### `BookingRow` – menu contestuale e modali

Ogni riga ha un menu a tre puntini (`Menus.Toggle` / `Menus.List`) con azioni diverse in base allo `status`:

| Azione                            | Come funziona                                                                   |
| --------------------------------- | ------------------------------------------------------------------------------- |
| **See Details**                   | `navigate(`/bookings/${id}`)` (React Router)                                    |
| **Check In** (solo `unconfirmed`) | `navigate(`/checkin/${id}`)`                                                    |
| **Check Out** (solo `checked-in`) | `useCheckout().mutateCheckedOut(id)`                                            |
| **Edit**                          | `Modal.Open opens="booking-edit"` → `CreateBookingForm bookingToEdit={booking}` |
| **Delete**                        | `Modal.Open opens="booking-delete"` → `ConfirmDelete` → `useDeleteBooking()`    |

### `CreateBookingForm` – form modale in due step

Il form è aperto da `AssignBooking` (creazione) o da `BookingRow` (modifica) dentro un `Modal.Window`, che gli passa automaticamente la prop `onCloseModal`.

1. **Dati dell'ospite** (solo in creazione): nome, email, documento e paese, validati con React Hook Form. Al submit viene recuperata la bandiera del paese da un'API esterna ([`apiCountryFlag`](src/services/apiCountryFlag.js)) e i dati vengono salvati nello stato locale `newGuestData`.
2. **Dati della prenotazione**: date di arrivo e partenza con `react-datepicker` collegato tramite `Controller`, numero di ospiti, ID della cabina (validato contro la lista caricata con `useCabins`), stato e note. Prezzo e numero di notti vengono calcolati con `date-fns`.

Al submit viene chiamato `useCreateBooking().mutateCreateBooking({ newBooking, newGuestData })` oppure `useEditBooking().mutateEditBooking({ id, obj })`. Su Supabase queste operazioni sono **funzioni RPC** (`create_booking`, `update_booking`, `delete_booking`), così l'inserimento dell'ospite e della prenotazione avviene in un'unica transazione lato database.

### `BookingDetail`

Usa `useBooking()`, che legge `:bookingId` con `useParams` e lo inserisce nella `queryKey`. Mostra `BookingDataBox` (componente solo di presentazione) e i pulsanti Check In / Check Out / Delete; dopo l'eliminazione, il callback `onSuccess` passato a `mutate` riporta a `/bookings`.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 🏡 Cabine (Cabins)

La struttura è uguale a quella delle prenotazioni:

- **`CabinTableOpe`** – `Filter filterField="discount"` (`all` / `with-discount` / `no-discount`) e `SortBy` per nome, prezzo e capienza.
- **`useCabins`** – converte `?discount=with-discount` in `{ field: "discount", value: 1, method: "gte" }` (e `no-discount` in `lte 0`); `getCabins` applica il metodo in modo dinamico con `query[filter.method](field, value)`. La `queryKey` `["cabins", filter, sortBy]` rifà il fetch a ogni cambio di filtro o ordinamento.
- **`CabinTable`** – `Menus` + `Table` con le righe `CabinRow`.
- **`CabinRow`** – menu con **Duplicate** (`useCreateCabin` con una copia della cabina), **Edit** (modale con `CreateCabinForm cabinToEdit={cabin}`) e **Delete** (modale con `ConfirmDelete` → `useDeleteCabin`).
- **`AddCabin`** – `Modal.Open` + `Modal.Window` con `CreateCabinForm` vuoto.
- **`CreateCabinForm`** – un solo form per creazione e modifica (`isEditSession`), validato con React Hook Form (es. lo sconto deve essere minore del prezzo, letto con `getValues`). Nei callback `onSuccess` resetta il form e chiude il modale.
- **`createEditCabin`** ([`apiCabins.js`](src/services/apiCabins.js)) – fa `insert` o `update` a seconda della presenza dell'`id`. Se l'immagine è un nuovo file la carica nel bucket `Cabin_Imgs` di **Supabase Storage**; se l'upload fallisce, elimina la cabina appena creata per non lasciare dati incoerenti.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 🛎️ Check-in e Check-out

- **[`CheckinBooking`](src/features/check-in-out/CheckinBooking.jsx)** (route `/checkin/:bookingId`) combina tre hook: `useBooking` (prenotazione dall'URL), `useSettings` (prezzo della colazione) e `useCheckin`. Due checkbox permettono di aggiungere la colazione (prezzo calcolato come `breakfast_price × ospiti × notti`) e di confermare il pagamento. `useCheckin` aggiorna lo stato a `checked-in`, segna `has_paid: true`, invalida le query attive e rimanda alla home con `useNavigate`.
- **Check-out** – disponibile nel menu della riga, nel dettaglio della prenotazione e nella dashboard; `useCheckout` imposta lo stato a `checked-out`.
- **[`TodayActivity`](src/features/check-in-out/TodayActivity.jsx)** – con `useTodayActivity` recupera solo le prenotazioni in arrivo oggi (`unconfirmed`) o in partenza oggi (`checked-in`), filtrate direttamente su Supabase con `.or(...)`. Ogni `TodayItem` usa `Button as={NavLink}` per portare al check-in o al dettaglio della prenotazione.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 📊 Dashboard

- **`DashboardFilter`** riusa `Filter` con `filterField="last"` (7 / 30 / 90 giorni).
- **`useRecentBookings`** e **`useRecentStays`** leggono `?last=` dall'URL, calcolano la data di partenza con `subDays` e la includono nella `queryKey`: cambiando periodo, React Query scarica i nuovi dati (o li prende dalla cache se già presenti).
- **`DashboardLayout`** combina queste query con `useCabins` e passa i dati a:
  - `Stats` – numero di prenotazioni, check-in, vendite e tasso di occupazione;
  - `SalesChart` e `DurationChart` – grafici realizzati con **Recharts**;
  - `TodayActivity` – arrivi e partenze del giorno.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 🔐 Autenticazione e Utenti

- Il client Supabase ([`supabase.js`](src/services/supabase.js)) salva la sessione in `sessionStorage`, con refresh automatico del token.
- **`useUser`** è la query `["user"]` usata da `ProtectedRoute`, `Header` e dai form dell'account; `isAuthenticated` deriva da `user.role === "authenticated"`.
- **`LoginForm` → `useLogin`**: dopo l'accesso scrive direttamente l'utente in cache con `setQueryData(["user"], …)` (senza un secondo fetch) e naviga su `/dashboard`.
- **`Logout` → `useLogout`**: svuota la cache dell'utente e porta su `/login`.
- **`SignupForm` → `useSignup`** (pagina `/users`): crea un nuovo utente staff, con validazione dell'email e della conferma password.
- **`UpdateUserDataForm` / `UpdatePasswordForm` → `useUpdateUser`**: aggiornano nome, avatar (caricato nel bucket `Avatars`) o password e aggiornano la cache `["user"]`, così l'avatar nell'header cambia subito.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## ⚙️ Impostazioni

[`UpdateSettingsForm`](src/features/settings/UpdateSettingsForm.jsx) carica le impostazioni con `useSettings` e le passa a React Hook Form tramite `values`. Ogni campo viene salvato **al blur** con `useEditSetting().mutateEditSetting({ [campo]: valore })`, che aggiorna l'unica riga della tabella `Settings` e invalida `["settings"]`.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 🧩 Componenti UI riutilizzabili

I componenti più importanti usano il **Compound Component Pattern** con la Context API:

### `Modal`

```jsx
<Modal>
  <Modal.Open opens="booking-form">
    <Button>Assign a new booking</Button>
  </Modal.Open>
  <Modal.Window name="booking-form">
    <CreateBookingForm />
  </Modal.Window>
</Modal>
```

- Il context tiene traccia del nome della finestra aperta (`openModal`).
- `Modal.Open` usa `cloneElement` per aggiungere l'`onClick` al pulsante figlio.
- `Modal.Window` viene renderizzato con `createPortal` su `document.body`, si chiude cliccando fuori (`useOutsideClick`) e passa `onCloseModal` al form figlio, che può chiudere il modale dopo una mutation riuscita.

### `Menus`

Menu contestuale per le righe della tabella: `Menus.Toggle` calcola la posizione del pulsante con `getBoundingClientRect`, `Menus.List` viene renderizzato in un portal e `Menus.Button` esegue l'azione e chiude il menu. Un solo menu può essere aperto alla volta, perché il provider è condiviso da tutta la tabella.

### `Table`

`Table` passa le `columns` (grid template) tramite context a `Table.Header` e `Table.Row`; `Table.Body` riceve `data` e una **render prop**; `Table.Footer` ospita la paginazione e si nasconde se è vuoto (`:has`).

### Altri

- **`Filter`**, **`SortBy`**, **`Pagination`** – leggono e scrivono i search params, quindi funzionano con qualsiasi tabella.
- **`ConfirmDelete`** – conferma generica usata nei modali di eliminazione.
- **`DarkModeToggle`** + **`DarkModeProvider`** – tema chiaro/scuro salvato con `useLocalStorageState`, applicato come classe sull'elemento `<html>`.
- **`ErrorFallback`** – usato sia da `react-error-boundary` sia dagli `errorElement` del router.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 🚀 Getting Started

### 1️⃣ Clona la repository

```bash
git clone https://github.com/AntonioDS1/react-the-wild-oasis.git
cd react-the-wild-oasis
```

### 2️⃣ Installa le dipendenze

```bash
npm install
```

### 3️⃣ Avvia il server di sviluppo

```bash
npm run dev
```

### Altri script

| Comando           | Descrizione                                |
| ----------------- | ------------------------------------------ |
| `npm run build`   | Build di produzione nella cartella `dist/` |
| `npm run preview` | Anteprima locale della build               |
| `npm run lint`    | Linting con Oxlint                         |

> Per usare un tuo progetto Supabase, modifica `supabaseUrl` e la chiave in [`src/services/supabase.js`](src/services/supabase.js). Il database deve contenere le tabelle `Bookings`, `Cabins`, `Guests` e `Settings`, i bucket `Cabin_Imgs` e `Avatars` e le funzioni RPC `create_booking`, `update_booking` e `delete_booking`. Per popolare il database con dati di esempio puoi usare il componente [`src/data/Uploader.jsx`](src/data/Uploader.jsx).

### Deploy

- **Netlify** – il file [`public/netlify.toml`](public/netlify.toml) reindirizza tutte le route su `index.html`, così il routing lato client funziona anche ricaricando la pagina.
- **Vercel** – deploy diretto della build Vite.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 🔗 Link Utili

🌐 **Demo Netlify**
👉 https://the-wild-oasis-antoniods1.netlify.app/bookings?status=all&page=1

▲ **Demo Vercel**
👉 https://react-the-wild-oasis-eight.vercel.app/

📂 **Repository GitHub**
👉 https://github.com/AntonioDS1/react-the-wild-oasis

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

## 📬 Contact

**Antonio De Siena**

GitHub: https://github.com/AntonioDS1
Project Link: https://github.com/AntonioDS1/react-the-wild-oasis

<p align="right">(<a href="#readme-top">back to top</a>)</p>
