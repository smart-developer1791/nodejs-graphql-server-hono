# Node.js GraphQL Server (Hono Version)

![Node.js](https://img.shields.io/badge/node-%3E%3D22-green)
![GraphQL](https://img.shields.io/badge/graphql-16.x-blue)
![Hono](https://img.shields.io/badge/hono-4.x-orange)
![GraphiQL](https://img.shields.io/badge/graphiql-embedded-yellow)
![Render](https://img.shields.io/badge/render-deployed-brightgreen)

Minimal one-file GraphQL server with Hono and graphql-js, includes embedded GraphiQL UI.

- Uses **Hono** with **@hono/node-server** adapter  
- **graphql-js** as execution engine  
- Fully written in **TypeScript**  
- One-file, minimal boilerplate  
- Deployable anywhere Node.js is supported

---

## Run Locally

1. Install dependencies:

```
npm install
```

2. Run the server:

```
npm run dev
```

3. Open GraphiQL:

[http://localhost:8080/](http://localhost:8080/)

---

## Endpoints

| Path       | Method | Description                     |
|------------|--------|---------------------------------|
| `/graphql` | POST   | Main GraphQL endpoint           |
| `/`        | GET    | GraphiQL UI for interactive use |

---

## GraphQL Queries (Examples)

### 1. Hello query

```
{
  hello
}
```

### 2. Get all users

```
{
  users {
    id
    name
    email
  }
}
```

### 3. Get a single user by ID

```
{
  user(id: "2") {
    id
    name
    email
  }
}
```

---

## GraphQL Mutation

### Send a message

```
mutation {
  sendMessage(message: "Hello world!") {
    message
    timestamp
  }
}
```

---

## Curl Examples

### Query Hello

``` 
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"{ hello }\"}"
```

### Query All Users

``` 
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"{ users { id name email } }\"}"
```

### Query Single User

``` 
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"{ user(id: \\\"2\\\") { id name email } }\"}"
```

### Mutation: Send Message

``` 
curl -X POST http://localhost:8080/graphql \
  -H "Content-Type: application/json" \
  -d "{\"query\":\"mutation { sendMessage(message: \\\"Hello from curl\\\") { message timestamp } }\"}"
```

---

## Features

- **GraphQL Queries**: `hello`, `users`, `user(id: ID)`
- **GraphQL Mutation**: `sendMessage(message: String)`
- Interactive **GraphiQL UI** at `/`
- Runs on **Hono** with **@hono/node-server** adapter
- Fully written in **TypeScript**
- Fully deployable on **Render.com**

---

## Technology Stack

- **Node.js >=22** – JavaScript runtime
- **Hono 4.x** – Lightweight HTTP router
- **@hono/node-server** – Node.js adapter for Hono
- **graphql 16.x** – Official GraphQL execution engine
- **GraphiQL** – Embedded interactive IDE
- **TypeScript** – Strict typing and compile-time safety
- **Render.com** – Zero-config deployment

---

## Deploy in 10 seconds

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)
