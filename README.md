# Native TypeScript Service

A dependency-free HTTP service written in erasable TypeScript and executed directly by Node.js 23.6. Node strips type annotations before running the module, so the development path does not need a transpile step.

## Run it

Use Node.js 23.6 or newer:

```sh
npm install
npm start
```

For watch mode and a separate type check:

```sh
npm run dev
npm run check
```

Visit `http://localhost:3000/health`.

The `erasableSyntaxOnly` compiler option keeps the source within syntax Node can safely remove. Features that require JavaScript generation—such as enums, parameter properties, and namespaces with runtime code—are intentionally excluded.
