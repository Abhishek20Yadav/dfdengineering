# dfdengineering (MERN)

Needs Node 20+ and MongoDB (local or an Atlas URI).

    npm run setup
    copy server/.env.example to server/.env and fill it in
    npm run dev            # server + client, open http://localhost:5173

## Structure

    client/src/  components, services (API calls), legacy (page logic), styles
    server/      config, models, controllers, routes, middleware, services, utils

Production: `npm run build`, then `npm start`.
