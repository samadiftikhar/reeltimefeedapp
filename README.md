# Social Feed

A social feed app built with React. People can sign up, share posts with images, and edit or delete their own posts. It runs on the [Social Feed API](https://github.com/samadiftikhar/backend-rest-api-nodejs).

## Features

- Sign-up and login, with protected and public-only routes
- Create, edit and delete posts with image uploads
- Socket.IO client that applies created, updated and deleted posts directly to the React Query cache
- Automatic sign-out when a session expires
- Loading skeletons, confirmation dialogs and toast messages

## Built with

React 19, Vite, TanStack Query, Zustand, Socket.IO client, React Hook Form, Axios, Material UI, Tailwind CSS

## Run it locally

```bash
git clone https://github.com/samadiftikhar/reeltimefeedapp.git
cd reeltimefeedapp
npm install
```

Set the API address in `.env`:

```
VITE_BASE_URL=http://localhost:8000
```

Then start the app:

```bash
npm run dev
```

## How it is organised

```
src/
├── app/         Providers, routes and Zustand stores
├── components/  Reusable UI and form components
├── features/    Auth and feed, each with its own API, hooks and pages
├── hooks/       Shared hooks, including the socket hook
├── layouts/     App and auth layouts
├── realtime/    Applies socket events to the query cache
└── services/    Axios instance and socket connection
```

Server data lives in TanStack Query and session state in Zustand. An Axios interceptor adds the token to each request.

## Author

Abdul Samad Iftikhar · [LinkedIn](https://www.linkedin.com/in/abdulsamad-frontend)
