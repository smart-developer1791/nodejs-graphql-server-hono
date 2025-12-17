import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { graphql, buildSchema } from 'graphql';

/* ==================================================================
   GraphQL schema definition (SDL)
   ------------------------------------------------------------------
   - buildSchema parses GraphQL SDL into an executable schema
   - This is the simplest way to define a schema (no AST / classes)
   - Good for small projects and demos
   ================================================================== */

const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Message {
    message: String!
    timestamp: String!
  }

  type Query {
    hello: String!
    users: [User!]!
    user(id: ID!): User
  }

  type Mutation {
    sendMessage(message: String!): Message!
  }
`);

/* ==================================================================
   In-memory data store
   ------------------------------------------------------------------
   - Acts as a fake database
   - Data is reset on every server restart
   - Useful for demos and local development
   ================================================================== */

const USERS = [
  { id: '1', name: 'Alice', email: 'alice@example.com' },
  { id: '2', name: 'Bob', email: 'bob@example.com' },
  { id: '3', name: 'Carol', email: 'carol@example.com' },
];

/* ==================================================================
   Root resolvers
   ------------------------------------------------------------------
   - rootValue is an object whose properties map to schema fields
   - Each function is executed when the corresponding field is queried
   - This is the "business logic" layer of GraphQL
   ================================================================== */

const root = {
  /**
   * Simple query resolver
   */
  hello: () => 'Hello from GraphQL!',

  /**
   * Returns the full users list
   */
  users: () => USERS,

  /**
   * Resolver with arguments
   * GraphQL automatically passes arguments as a single object
   */
  user: ({ id }: { id: string }) =>
    USERS.find(u => u.id === id),

  /**
   * Mutation resolver
   * Mutations are regular functions with side effects
   */
  sendMessage: ({ message }: { message: string }) => ({
    message,
    timestamp: new Date().toISOString(),
  }),
};

/* ==================================================================
   GraphiQL UI (static HTML)
   ------------------------------------------------------------------
   - Served as-is on GET /
   - Uses CDN versions of React and GraphiQL
   - Fetches GraphQL queries from POST /graphql
   - No build step required
   ================================================================== */

const graphiqlHTML = `
<!DOCTYPE html>
<html>
  <head>
    <title>Node.js GraphQL Server</title>
    <link
      href="https://unpkg.com/graphiql@2.2.0/graphiql.min.css"
      rel="stylesheet"
    />
  </head>
  <body style="margin:0; height:100vh;">
    <div id="graphiql" style="height:100vh;"></div>

    <!-- React runtime (UMD builds) -->
    <script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>

    <!-- GraphiQL UI -->
    <script src="https://unpkg.com/graphiql@2.2.0/graphiql.min.js"></script>

    <script>
      /**
       * GraphiQL fetcher
       * Sends GraphQL operations to the backend
       */
      const fetcher = graphQLParams =>
        fetch('/graphql', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(graphQLParams),
        }).then(res => res.json());

      /**
       * Mount GraphiQL into the page
       */
      ReactDOM.render(
        React.createElement(GraphiQL, { fetcher }),
        document.getElementById('graphiql')
      );
    </script>
  </body>
</html>
`;

/* ==================================================================
   Hono application
   ------------------------------------------------------------------
   - Hono is a minimal router built on top of the Fetch API
   - Works in Node.js, Bun, Deno, Cloudflare Workers, etc.
   ================================================================== */

const app = new Hono();

/**
 * GET /
 * ------------------------------------------------------------------
 * Serves the GraphiQL UI
 * This endpoint is purely static HTML
 */
app.get('/', c => {
  return c.html(graphiqlHTML);
});

/**
 * POST /graphql
 * ------------------------------------------------------------------
 * Main GraphQL HTTP endpoint
 * - Expects JSON body: { query, variables }
 * - Executes the GraphQL operation using graphql-js
 * - Returns execution result as JSON
 */
app.post('/graphql', async c => {
  try {
    // Parse request body (Hono handles body parsing)
    const { query, variables } = await c.req.json();

    // Execute GraphQL operation
    const result = await graphql({
      schema,
      source: query,
      rootValue: root,
      variableValues: variables,
    });

    // Successful execution (even if GraphQL returned errors)
    return c.json(result);
  } catch (err) {
    // Malformed JSON or execution failure
    return c.json(
      {
        error: err instanceof Error ? err.message : String(err),
      },
      400
    );
  }
});

/* ==================================================================
   Server bootstrap
   ------------------------------------------------------------------
   - @hono/node-server adapts Hono's fetch() handler to Node.js HTTP
   - Callback is executed once the server is listening
   ================================================================== */

const PORT = 8080;
const BASE_URL = `http://localhost:${PORT}`;

serve(
  {
    fetch: app.fetch,
    port: PORT,
  },
  () => {
    console.log(`🚀 Server running at ${BASE_URL}/`);
    console.log(`🧪 GraphiQL UI → ${BASE_URL}/`);
    console.log(`🔗 GraphQL API → ${BASE_URL}/graphql`);
  }
);
