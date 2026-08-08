# City-no-back-gate-prc

City Project — Complete Backend Development Reference & Practice (Beginner to Expert)

---

## Table of Contents

1. [The Web — Fundamentals](#1-the-web--fundamentals)
2. [Web Services](#2-web-services)
3. [API — Application Programming Interface](#3-api--application-programming-interface)
4. [Node.js — JavaScript Runtime](#4-nodejs--javascript-runtime)
    - [4.1 package.json — The Heart of Every Node.js Project](#41-packagejson--the-heart-of-every-nodejs-project)
5. [TypeScript — Typed JavaScript](#5-typescript--typed-javascript)
6. [REST API — In Depth](#6-rest-api--in-depth)
7. [GraphQL](#7-graphql)
8. [WebSocket — Real-Time Communication](#8-websocket--real-time-communication)
9. [Architecture — Monolith vs Microservices](#9-architecture--monolith-vs-microservices)
10. [PostgreSQL — Relational Database](#10-postgresql--relational-database)
11. [MongoDB — NoSQL Document Database](#11-mongodb--nosql-document-database)
12. [Redis — In-Memory Data Store](#12-redis--in-memory-data-store)
13. [Project Setup & Commands](#13-project-setup--commands)
14. [Project Structure](#14-project-structure)
15. [Environment Variables](#15-environment-variables)
16. [Quick Revision Cheat Sheet](#16-quick-revision-cheat-sheet)
17. [Authentication & Authorization (JWT)](#17-authentication--authorization-jwt)
18. [Middleware — Deep Dive](#18-middleware--deep-dive)
19. [Error Handling — Production Patterns](#19-error-handling--production-patterns)
20. [Input Validation — Zod](#20-input-validation--zod)
21. [Prisma — Database ORM (Complete Guide)](#21-prisma--database-orm-complete-guide)
22. [Security Best Practices](#22-security-best-practices)
23. [Testing — Jest & Supertest](#23-testing--jest--supertest)
24. [Logging — Pino & Winston](#24-logging--pino--winston)
25. [Deployment & DevOps](#25-deployment--devops)
26. [Design Patterns for Backend](#26-design-patterns-for-backend)
27. [Advanced TypeScript Patterns](#27-advanced-typescript-patterns)
28. [Database Relationships Explained](#28-database-relationships-explained)
29. [API Pagination, Filtering & Sorting](#29-api-pagination-filtering--sorting)
30. [Caching Strategies](#30-caching-strategies)
31. [Message Queues & Background Jobs](#31-message-queues--background-jobs)
32. [Monitoring & Health Checks](#32-monitoring--health-checks)
33. [Complete API Example — Putting It All Together](#33-complete-api-example--putting-it-all-together)

---

## 1. The Web — Fundamentals

### What is the Web?

The **World Wide Web (WWW)** is a system of interlinked documents and resources accessed via the **Internet** using **HTTP/HTTPS** protocols.

### How the Web Works

```
Client (Browser/App)  --->  HTTP Request  --->  Server
Client (Browser/App)  <---  HTTP Response <---  Server
```

| Term | Definition |
|------|-----------|
| **Client** | The device/application that sends requests (browser, mobile app, Postman) |
| **Server** | The machine that receives requests, processes them, and sends responses |
| **HTTP** | HyperText Transfer Protocol — rules for communication between client and server |
| **HTTPS** | HTTP + SSL/TLS encryption for secure communication |
| **URL** | Uniform Resource Locator — address to locate a resource on the web |
| **DNS** | Domain Name System — translates domain names (google.com) to IP addresses |
| **IP Address** | Unique numerical address of a machine on the network |
| **Port** | A logical endpoint for communication (e.g., 80 for HTTP, 443 for HTTPS, 3000 for dev) |

### HTTP Request Anatomy

```
METHOD /path HTTP/1.1
Host: example.com
Content-Type: application/json
Authorization: Bearer <token>

{ "body": "data" }
```

### HTTP Response Anatomy

```
HTTP/1.1 200 OK
Content-Type: application/json

{ "message": "success", "data": {...} }
```

### HTTP Methods

| Method | Purpose | Idempotent | Safe |
|--------|---------|-----------|------|
| `GET` | Retrieve data | Yes | Yes |
| `POST` | Create new resource | No | No |
| `PUT` | Replace entire resource | Yes | No |
| `PATCH` | Partially update resource | No | No |
| `DELETE` | Remove resource | Yes | No |
| `HEAD` | Get headers only (no body) | Yes | Yes |
| `OPTIONS` | Describe communication options | Yes | Yes |

### HTTP Status Codes

| Range | Category | Examples |
|-------|----------|----------|
| **1xx** | Informational | 100 Continue, 101 Switching Protocols |
| **2xx** | Success | 200 OK, 201 Created, 204 No Content |
| **3xx** | Redirection | 301 Moved Permanently, 304 Not Modified |
| **4xx** | Client Error | 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests |
| **5xx** | Server Error | 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable |

### Client vs Server

| Aspect | Client-Side | Server-Side |
|--------|-------------|-------------|
| Runs on | User's browser/device | Remote server |
| Languages | HTML, CSS, JavaScript | TypeScript, Python, Java, Go, etc. |
| Access | Limited (sandbox) | Full (DB, file system, network) |
| Security | Exposed to user | Hidden from user |

---

## 2. Web Services

### What is a Web Service?

A **web service** is a software system designed to allow **machine-to-machine communication** over a network using standard protocols.

### Types of Web Services

| Type | Protocol | Data Format | Description |
|------|----------|-------------|-------------|
| **SOAP** | HTTP/SMTP | XML | Strict contract (WSDL), enterprise-heavy |
| **REST** | HTTP | JSON/XML | Stateless, resource-based, most popular |
| **GraphQL** | HTTP | JSON | Query language, client decides what data to fetch |
| **gRPC** | HTTP/2 | Protocol Buffers | High performance, binary, service-to-service |
| **WebSocket** | WS/WSS | Any | Full-duplex, real-time, persistent connection |

### SOAP vs REST vs GraphQL

| Feature | SOAP | REST | GraphQL |
|---------|------|------|---------|
| Protocol | Strict (WSDL) | HTTP conventions | HTTP (single endpoint) |
| Data format | XML only | JSON (usually) | JSON |
| Over-fetching | Yes | Yes | No |
| Under-fetching | Yes | Yes | No |
| Caching | Complex | Easy (HTTP cache) | Custom |
| Learning curve | High | Low | Medium |
| Use case | Banking, enterprise | General APIs | Complex frontends |

---

## 3. API — Application Programming Interface

### What is an API?

An **API** is a contract/interface that defines how two software components communicate with each other. It specifies **what** you can request and **what** you get back.

### Types of APIs

| Type | Description | Example |
|------|-------------|---------|
| **Web API** | Accessible over HTTP/HTTPS | REST API, GraphQL |
| **Library API** | Functions/classes in a package | `express()`, `pg.Pool()` |
| **OS API** | Interface to operating system | File system, network calls |
| **Database API** | Interface to database operations | SQL queries, MongoDB driver |
| **Hardware API** | Interface to hardware | Camera, GPS, Bluetooth |

### API Architecture Styles

```
┌─────────────────────────────────────────────────────────┐
│                   API Styles                              │
├──────────┬──────────┬──────────┬──────────┬─────────────┤
│   REST   │ GraphQL  │   gRPC   │   SOAP   │  WebSocket  │
├──────────┼──────────┼──────────┼──────────┼─────────────┤
│ Resource │ Query    │ RPC-based│ Contract │ Event-based │
│ based    │ Language │ Binary   │ XML      │ Real-time   │
└──────────┴──────────┴──────────┴──────────┴─────────────┘
```

### API Authentication Methods

| Method | How it works | Use case |
|--------|-------------|----------|
| **API Key** | Key in header/query param | Simple public APIs |
| **Bearer Token (JWT)** | Token in Authorization header | User authentication |
| **OAuth 2.0** | Token exchange flow | Third-party access (Google, GitHub) |
| **Basic Auth** | Base64 encoded username:password | Internal/simple APIs |
| **Session/Cookie** | Server-side session with cookie | Traditional web apps |

### API Best Practices

- Use nouns for resources: `/users`, `/orders` (not `/getUsers`)
- Use HTTP methods for actions
- Version your API: `/api/v1/users`
- Return proper status codes
- Paginate large datasets
- Rate limit requests
- Validate input at boundaries
- Use HTTPS always in production

---

## 4. Node.js — JavaScript Runtime

### What is Node.js?

**Node.js** is a JavaScript runtime built on Chrome's **V8 engine** that allows JavaScript to run **outside the browser** — on servers, computers, and IoT devices.

### Why Node.js?

| Feature | Description |
|---------|-------------|
| **Non-blocking I/O** | Handles thousands of concurrent connections |
| **Single-threaded** | Event loop handles async operations efficiently |
| **npm ecosystem** | Largest package registry in the world |
| **Full-stack JS** | Same language on frontend and backend |
| **Fast** | V8 engine compiles JS to machine code |

### Node.js Architecture

```
┌──────────────────────────────────────┐
│          Your Application            │
├──────────────────────────────────────┤
│          Node.js APIs                │
│   (fs, http, path, crypto, etc.)     │
├──────────────────────────────────────┤
│          libuv (Event Loop)          │
│   Thread Pool | Async I/O | Timers   │
├──────────────────────────────────────┤
│          V8 Engine (Google)          │
│   Compiles JS → Machine Code         │
└──────────────────────────────────────┘
```

### Event Loop Phases

```
   ┌───────────────────────────┐
┌─>│         Timers            │  (setTimeout, setInterval)
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │     Pending Callbacks     │  (I/O callbacks)
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │       Idle, Prepare       │  (internal)
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │          Poll             │  (retrieve new I/O events)
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │          Check            │  (setImmediate)
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
└──┤     Close Callbacks       │  (socket.on('close'))
   └───────────────────────────┘
```

### Node.js Core Modules

| Module | Purpose | Example |
|--------|---------|---------|
| `http` | Create HTTP server | `http.createServer()` |
| `fs` | File system operations | `fs.readFile()` |
| `path` | File path utilities | `path.join()` |
| `os` | Operating system info | `os.cpus()` |
| `crypto` | Cryptographic functions | `crypto.randomBytes()` |
| `events` | Event emitter pattern | `emitter.on('event', cb)` |
| `stream` | Streaming data | `readable.pipe(writable)` |
| `cluster` | Multi-process | `cluster.fork()` |
| `child_process` | Spawn processes | `exec('ls')` |
| `url` | URL parsing | `new URL(str)` |

### Node.js Commands

```bash
# Check Node.js version
node --version

# Run a JavaScript file
node index.js

# Run with watch mode (auto-restart on changes) — Node 18+
node --watch index.js

# Open Node.js REPL (interactive shell)
node

# Initialize a new project
npm init -y

# Install a package
npm install express

# Install as dev dependency
npm install --save-dev typescript

# Install globally
npm install -g nodemon

# Run a script from package.json
npm run dev

# List installed packages
npm list

# Update packages
npm update

# Remove a package
npm uninstall express

# Audit for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

---

## 4.1 package.json — The Heart of Every Node.js Project

### What is package.json?

`package.json` is a **manifest file** that contains metadata about your project. It defines:
- Project name, version, description
- Entry point (main file)
- Scripts (commands to run)
- Dependencies (packages your app needs)
- Dev dependencies (packages needed only during development)
- Project configuration

Every Node.js project **must** have a `package.json`.

### Creating package.json

```bash
# Interactive (asks questions)
npm init

# Skip questions (creates with defaults)
npm init -y
```

### package.json — Complete Anatomy

```json
{
  "name": "city-backend",
  "version": "1.0.0",
  "description": "City backend API with TypeScript",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "type": "commonjs",
  "engines": {
    "node": ">=18.0.0"
  },
  "scripts": {
    "build": "tsc",
    "start": "node dist/index.js",
    "dev": "tsx watch src/index.ts",
    "test": "jest",
    "lint": "eslint src --ext .ts",
    "format": "prettier --write \"src/**/*.ts\"",
    "prisma:migrate": "prisma migrate dev",
    "prisma:generate": "prisma generate",
    "prisma:studio": "prisma studio"
  },
  "keywords": ["typescript", "nodejs", "backend", "rest-api"],
  "author": "Shaik-NagurSharif",
  "license": "Apache-2.0",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/Shaik-NagurSharif/City-no-back-gate-prc.git"
  },
  "bugs": {
    "url": "https://github.com/Shaik-NagurSharif/City-no-back-gate-prc/issues"
  },
  "homepage": "https://github.com/Shaik-NagurSharif/City-no-back-gate-prc#readme",
  "dependencies": {
    "express": "^4.18.2",
    "@apollo/server": "^4.9.0",
    "socket.io": "^4.7.0",
    "@prisma/client": "^5.7.0",
    "mongoose": "^8.0.0",
    "ioredis": "^5.3.0",
    "jsonwebtoken": "^9.0.0",
    "bcrypt": "^5.1.0",
    "zod": "^3.22.0",
    "cors": "^2.8.5",
    "helmet": "^7.1.0",
    "dotenv": "^16.3.0",
    "pino": "^8.16.0"
  },
  "devDependencies": {
    "typescript": "^5.3.0",
    "@types/node": "^20.10.0",
    "@types/express": "^4.17.21",
    "tsx": "^4.6.0",
    "nodemon": "^3.0.0",
    "prisma": "^5.7.0",
    "jest": "^29.7.0",
    "@types/jest": "^29.5.0",
    "ts-jest": "^29.1.0",
    "supertest": "^6.3.0",
    "@types/supertest": "^2.0.16",
    "eslint": "^8.55.0",
    "prettier": "^3.1.0",
    "@typescript-eslint/parser": "^6.13.0",
    "@typescript-eslint/eslint-plugin": "^6.13.0"
  }
}
```

### Every Field Explained

| Field | Purpose | Example |
|-------|---------|---------|
| `name` | Package name (lowercase, no spaces) | `"city-backend"` |
| `version` | Semantic versioning (MAJOR.MINOR.PATCH) | `"1.0.0"` |
| `description` | Short project description | `"City backend API"` |
| `main` | Entry point when package is imported | `"dist/index.js"` |
| `types` | TypeScript declaration entry | `"dist/index.d.ts"` |
| `type` | Module system: `"commonjs"` or `"module"` | `"commonjs"` |
| `engines` | Required Node.js version | `{"node": ">=18.0.0"}` |
| `scripts` | Custom commands to run with `npm run` | `"dev": "tsx watch src/index.ts"` |
| `keywords` | Search keywords (for npm registry) | `["typescript", "api"]` |
| `author` | Creator of the package | `"Your Name"` |
| `license` | License type | `"MIT"`, `"Apache-2.0"`, `"ISC"` |
| `repository` | Source code location | GitHub URL |
| `dependencies` | Packages needed in PRODUCTION | `express`, `pg` |
| `devDependencies` | Packages needed only for DEVELOPMENT | `typescript`, `jest` |
| `peerDependencies` | Packages the consumer must install | (for libraries) |

---

### Dependencies vs DevDependencies vs PeerDependencies

#### dependencies (Runtime / Production)

Packages that your app **needs to run** in production. They get installed when users run `npm install` your package.

```bash
npm install express        # Adds to "dependencies"
npm install mongoose
npm install ioredis
```

**Examples of runtime dependencies:**

| Package | Why it's a dependency |
|---------|----------------------|
| `express` | Server framework — app won't run without it |
| `@prisma/client` | Database queries at runtime |
| `mongoose` | MongoDB operations at runtime |
| `ioredis` | Redis operations at runtime |
| `jsonwebtoken` | Token verification at runtime |
| `bcrypt` | Password hashing at runtime |
| `zod` | Input validation at runtime |
| `cors` | CORS handling at runtime |
| `helmet` | Security headers at runtime |
| `dotenv` | Load .env variables at runtime |
| `pino` | Logging at runtime |
| `socket.io` | WebSocket at runtime |
| `graphql` | GraphQL execution at runtime |
| `bullmq` | Background jobs at runtime |

#### devDependencies (Development Only)

Packages needed **only during development** — compiling, testing, linting, formatting. They are **NOT included** in production builds.

```bash
npm install --save-dev typescript    # Adds to "devDependencies"
npm install -D jest                  # -D is shorthand for --save-dev
```

**Examples of dev dependencies:**

| Package | Why it's a devDependency |
|---------|--------------------------|
| `typescript` | Compiles TS→JS (not needed at runtime, JS runs) |
| `@types/node` | Type definitions for Node.js (compile-time only) |
| `@types/express` | Type definitions for Express (compile-time only) |
| `tsx` / `ts-node` | Run TS directly in dev (prod uses compiled JS) |
| `nodemon` | Auto-restart on file change (dev convenience) |
| `jest` | Testing framework (not shipped to prod) |
| `supertest` | HTTP testing (not shipped to prod) |
| `eslint` | Code linting (dev tooling) |
| `prettier` | Code formatting (dev tooling) |
| `prisma` | CLI for migrations (client is in dependencies) |
| `@graphql-codegen/cli` | Code generation (build-time tool) |

#### peerDependencies (For Library Authors)

Tells consumers "you must also install this package." Used when writing **libraries/plugins**, not applications.

```json
{
  "peerDependencies": {
    "react": "^18.0.0"    // User must have React 18 installed
  }
}
```

#### The Key Rule

```
┌─────────────────────────────────────────────────────────┐
│  Does the app NEED this package to RUN in production?   │
│                                                          │
│  YES → dependencies        (npm install express)         │
│  NO  → devDependencies     (npm install -D typescript)   │
└─────────────────────────────────────────────────────────┘
```

---

### Semantic Versioning (SemVer)

Version format: `MAJOR.MINOR.PATCH` → `5.3.2`

| Change | When | Example |
|--------|------|---------|
| **MAJOR** (5.x.x) | Breaking changes (not backward-compatible) | Express 4 → 5 |
| **MINOR** (x.3.x) | New features (backward-compatible) | Added new method |
| **PATCH** (x.x.2) | Bug fixes (backward-compatible) | Fixed a crash |

### Version Ranges in package.json

| Symbol | Meaning | Example | Installs |
|--------|---------|---------|----------|
| `^4.18.2` | Compatible with version (MINOR + PATCH updates) | `^4.18.2` | 4.18.2 to <5.0.0 |
| `~4.18.2` | Approximately (PATCH updates only) | `~4.18.2` | 4.18.2 to <4.19.0 |
| `4.18.2` | Exact version only | `4.18.2` | Exactly 4.18.2 |
| `*` | Any version | `*` | Latest |
| `>=4.0.0` | Greater than or equal | `>=4.0.0` | 4.0.0 and above |
| `4.18.x` | Any patch version | `4.18.x` | 4.18.0 to 4.18.999 |

**Most common:** `^` (caret) — allows minor and patch updates (safe for most packages).

---

### package-lock.json

| Aspect | package.json | package-lock.json |
|--------|-------------|-------------------|
| Purpose | Declares dependency ranges | Locks exact versions installed |
| Created by | You (manually or npm init) | npm (automatically) |
| Commit to git? | Yes | **Yes** (ensures same versions for all devs) |
| Editable? | Yes | No (auto-generated) |
| Example | `"express": "^4.18.2"` | `"express": "4.18.2"` (exact) |

**Why lock?** Without it, `npm install` might install different versions on different machines.

---

### Scripts — Custom Commands

```json
{
  "scripts": {
    "build": "tsc",
    "start": "node dist/index.js",
    "dev": "tsx watch src/index.ts",
    "dev:debug": "tsx watch --inspect src/index.ts",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "lint": "eslint src --ext .ts",
    "lint:fix": "eslint src --ext .ts --fix",
    "format": "prettier --write \"src/**/*.ts\"",
    "typecheck": "tsc --noEmit",
    "clean": "rm -rf dist",
    "prebuild": "npm run clean",
    "prestart": "npm run build"
  }
}
```

Running scripts:

```bash
npm run build            # Runs "tsc"
npm run dev              # Runs "tsx watch src/index.ts"
npm start                # Special: doesn't need "run" keyword
npm test                 # Special: doesn't need "run" keyword

# Pre/Post hooks (auto-run)
# "prebuild" runs automatically BEFORE "build"
# "postbuild" would run automatically AFTER "build"
```

| Script | What it does |
|--------|-------------|
| `build` | Compile TypeScript → JavaScript |
| `start` | Run compiled app in production |
| `dev` | Run with auto-restart on file changes |
| `test` | Run unit/integration tests |
| `lint` | Check code for errors/style issues |
| `lint:fix` | Auto-fix linting errors |
| `format` | Auto-format code with Prettier |
| `typecheck` | Check types without compiling |
| `clean` | Delete compiled output |

---

### "type" Field — Module System

| Value | Module System | Import Syntax | File Extension |
|-------|--------------|---------------|----------------|
| `"commonjs"` (default) | CommonJS (CJS) | `const x = require('x')` | `.js`, `.cjs` |
| `"module"` | ES Modules (ESM) | `import x from 'x'` | `.js`, `.mjs` |

```json
// CommonJS (traditional Node.js)
{ "type": "commonjs" }
// Files use: const express = require('express')

// ES Modules (modern)
{ "type": "module" }
// Files use: import express from 'express'
```

**With TypeScript:** You write `import/export` in `.ts` files regardless — TypeScript compiles them to the target module system based on `tsconfig.json`.

---

### node_modules Folder

```
node_modules/           ← All installed packages live here
├── express/            ← The express package
├── typescript/         ← TypeScript compiler
├── .package-lock.json
└── ... (hundreds/thousands of packages)
```

| Fact | Detail |
|------|--------|
| Created by | `npm install` |
| Contains | All dependencies + their sub-dependencies |
| Size | Can be hundreds of MB |
| Git? | **NEVER commit** (listed in .gitignore) |
| Recreate? | `npm install` reads package.json + lock file |
| Delete? | `rm -rf node_modules` then `npm install` to refresh |

---

### npm vs npx

| Command | Purpose | Example |
|---------|---------|---------|
| `npm` | Package manager (install, run scripts) | `npm install express` |
| `npx` | Execute a package binary without installing globally | `npx tsc --init` |

```bash
# npm — manages packages
npm install typescript       # Install to node_modules
npm run build                # Run a script

# npx — runs a package binary directly
npx tsc --init               # Runs tsc without global install
npx prisma migrate dev       # Runs prisma CLI
npx tsx src/index.ts         # Runs tsx without global install
npx create-react-app myapp   # Runs package once without installing
```

**Rule:** Use `npx` for CLI tools you don't want to install globally.

---

### npm install Variations

```bash
# Install all dependencies from package.json
npm install
npm i                          # Shorthand

# Install production dependencies only (for deployment)
npm install --production
npm ci                         # Clean install (uses lock file exactly)

# Install specific package
npm install express            # → dependencies
npm install -D typescript      # → devDependencies (-D = --save-dev)
npm install -g nodemon         # → Global (available everywhere)

# Install specific version
npm install express@4.18.2     # Exact version
npm install express@4          # Latest in major 4

# Uninstall
npm uninstall express          # Remove package
npm uninstall -D typescript    # Remove from devDependencies

# Update
npm update                     # Update all within version ranges
npm outdated                   # Show outdated packages
```

### npm ci vs npm install

| Command | Use Case | Speed | Behavior |
|---------|----------|-------|----------|
| `npm install` | Development | Slower | Updates lock file if needed |
| `npm ci` | CI/CD & Production | Faster | Uses lock file exactly, deletes node_modules first |

**Best practice:** Use `npm ci` in CI/CD pipelines and Docker builds for reproducible installs.

---

### Global vs Local Packages

| Type | Install Command | Where stored | Use case |
|------|----------------|--------------|----------|
| **Local** | `npm install express` | `./node_modules/` | Project-specific packages |
| **Global** | `npm install -g nodemon` | System-wide | CLI tools used across projects |

```bash
# See global packages
npm list -g --depth=0

# See where global packages are stored
npm root -g

# Common global packages
npm install -g typescript      # tsc command everywhere
npm install -g nodemon         # nodemon command everywhere
npm install -g pm2             # pm2 process manager
npm install -g @railway/cli    # railway deployment
```

**Best practice:** Prefer **local** packages + `npx` over global installs. This ensures everyone on the team uses the same version.

---

### Interview Questions — package.json & Dependencies

| Question | Answer |
|----------|--------|
| What is package.json? | Manifest file with project metadata, scripts, and dependency declarations |
| Difference between dependencies and devDependencies? | Dependencies are needed at runtime; devDependencies are only for development (compiling, testing, linting) |
| Why is TypeScript a devDependency? | Because production runs compiled JavaScript, not TypeScript. The compiler is only needed during build |
| Why are @types/* packages devDependencies? | They provide type info for the compiler only — not needed at runtime |
| What is package-lock.json? | Locks exact versions of every installed package for reproducible installs |
| Should you commit package-lock.json? | Yes — ensures all developers and CI get identical dependency versions |
| Should you commit node_modules? | Never — it's auto-generated, huge, and platform-specific |
| What does `^4.18.2` mean? | Compatible updates allowed: ≥4.18.2 and <5.0.0 |
| What does `~4.18.2` mean? | Patch updates only: ≥4.18.2 and <4.19.0 |
| What is `npm ci`? | Clean install from lock file — faster, deterministic, used in CI/CD |
| What is npx? | Runs a package binary without permanently installing it |
| What does the "type" field do? | Sets the module system: "commonjs" (require) or "module" (import) |
| What are peerDependencies? | Packages a library expects the consumer to provide |
| What is `npm audit`? | Scans installed packages for known security vulnerabilities |
| What are pre/post scripts? | Auto-run hooks: `prebuild` runs before `build`, `postbuild` runs after |

---

### What is TypeScript?

**TypeScript** is a superset of JavaScript that adds **static typing**. It compiles down to plain JavaScript. TypeScript catches errors at compile time instead of runtime.

```
TypeScript (.ts) ---> tsc (compiler) ---> JavaScript (.js) ---> Node.js runs it
```

### Why TypeScript?

| Benefit | Description |
|---------|-------------|
| **Type Safety** | Catch bugs before runtime |
| **IntelliSense** | Better IDE autocomplete and documentation |
| **Refactoring** | Rename safely across entire codebase |
| **Self-documenting** | Types serve as documentation |
| **Scalability** | Easier to maintain large codebases |

### TypeScript Setup Commands

```bash
# Install TypeScript globally
npm install -g typescript

# Check TypeScript version
tsc --version

# Install TypeScript locally (recommended for projects)
npm install --save-dev typescript

# Initialize tsconfig.json
npx tsc --init

# Compile TypeScript
npx tsc

# Compile and watch for changes
npx tsc --watch

# Install Node.js type definitions
npm install --save-dev @types/node

# Install ts-node (run TS directly without compiling)
npm install --save-dev ts-node

# Install tsx (faster ts-node alternative)
npm install --save-dev tsx

# Run TypeScript file directly
npx ts-node src/index.ts
npx tsx src/index.ts

# Install nodemon for dev auto-restart
npm install --save-dev nodemon
```

### tsconfig.json — Essential Configuration

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### TypeScript Fundamentals

```typescript
// --- Basic Types ---
let name: string = "City";
let port: number = 3000;
let isActive: boolean = true;
let items: string[] = ["a", "b"];
let tuple: [string, number] = ["hello", 10];
let anything: any = "no type checking";
let unknown: unknown = "must check before use";

// --- Interfaces ---
interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user";           // Union type (literal)
  address?: string;                  // Optional
  readonly createdAt: Date;          // Cannot be reassigned
}

// --- Type Aliases ---
type ID = string | number;
type ApiResponse<T> = {
  success: boolean;
  data: T;
  error?: string;
};

// --- Enums ---
enum HttpStatus {
  OK = 200,
  CREATED = 201,
  BAD_REQUEST = 400,
  NOT_FOUND = 404,
  INTERNAL_ERROR = 500,
}

// --- Generics ---
function getFirst<T>(arr: T[]): T | undefined {
  return arr[0];
}

// --- Utility Types ---
type Partial<T>    // All properties optional
type Required<T>   // All properties required
type Pick<T, K>    // Pick specific properties
type Omit<T, K>    // Omit specific properties
type Record<K, V>  // Key-value map
type Readonly<T>   // All properties readonly

// --- Type Guards ---
function isString(value: unknown): value is string {
  return typeof value === "string";
}
```

---

## 6. REST API — In Depth

### What is REST?

**REST** (Representational State Transfer) is an architectural style for designing networked applications. It uses standard HTTP methods to perform CRUD operations on resources.

### REST Principles

| Principle | Description |
|-----------|-------------|
| **Stateless** | Each request contains all information needed; server stores no client state |
| **Client-Server** | Separation of concerns between UI and data storage |
| **Cacheable** | Responses must define themselves as cacheable or not |
| **Uniform Interface** | Consistent URL patterns and HTTP methods |
| **Layered System** | Client cannot tell if connected directly to server or intermediary |
| **Resource-Based** | Everything is a resource identified by a URI |

### REST URL Design

```
GET    /api/v1/users          → Get all users
GET    /api/v1/users/:id      → Get single user
POST   /api/v1/users          → Create user
PUT    /api/v1/users/:id      → Replace user
PATCH  /api/v1/users/:id      → Update user partially
DELETE /api/v1/users/:id      → Delete user

GET    /api/v1/users/:id/orders         → Get user's orders (nested resource)
GET    /api/v1/users?page=1&limit=10    → Pagination
GET    /api/v1/users?sort=name&order=asc → Sorting
GET    /api/v1/users?role=admin          → Filtering
```

### Express.js REST API Example (TypeScript)

```typescript
import express, { Request, Response, NextFunction } from "express";

const app = express();
app.use(express.json());

// Middleware
const logger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`${req.method} ${req.url}`);
  next();
};
app.use(logger);

// Routes
app.get("/api/v1/users", async (req: Request, res: Response) => {
  const users = await getUsersFromDB();
  res.status(200).json({ success: true, data: users });
});

app.post("/api/v1/users", async (req: Request, res: Response) => {
  const { name, email } = req.body;
  const user = await createUser({ name, email });
  res.status(201).json({ success: true, data: user });
});

app.listen(3000, () => console.log("Server running on port 3000"));
```

### REST Commands — Setup

```bash
# Install Express with types
npm install express
npm install --save-dev @types/express

# Install common middleware
npm install cors helmet morgan
npm install --save-dev @types/cors @types/morgan

# Install validation
npm install zod            # Schema validation (recommended)
npm install joi            # Alternative validation

# Install HTTP client for testing
npm install --save-dev axios

# Test with curl
curl -X GET http://localhost:3000/api/v1/users
curl -X POST http://localhost:3000/api/v1/users -H "Content-Type: application/json" -d '{"name":"John"}'
```

---

## 7. GraphQL

### What is GraphQL?

**GraphQL** is a query language for APIs developed by Facebook. The client specifies exactly what data it needs — no over-fetching or under-fetching.

### REST vs GraphQL

| Aspect | REST | GraphQL |
|--------|------|---------|
| Endpoints | Multiple (`/users`, `/posts`) | Single (`/graphql`) |
| Data fetching | Fixed structure | Client decides shape |
| Over-fetching | Common | Eliminated |
| Under-fetching | Common (multiple requests) | Eliminated (one request) |
| Versioning | `/v1`, `/v2` | Evolve schema (no versions) |
| Caching | HTTP caching (easy) | Custom (harder) |
| File upload | Native | Needs extra library |

### GraphQL Core Concepts

| Concept | Description |
|---------|-------------|
| **Schema** | Defines types, queries, mutations |
| **Query** | Read data (like GET) |
| **Mutation** | Write/modify data (like POST/PUT/DELETE) |
| **Subscription** | Real-time updates via WebSocket |
| **Resolver** | Function that returns data for a field |
| **Type** | Shape of data (User, Post, etc.) |

### GraphQL Schema Example

```graphql
type User {
  id: ID!
  name: String!
  email: String!
  posts: [Post!]!
}

type Post {
  id: ID!
  title: String!
  content: String!
  author: User!
}

type Query {
  users: [User!]!
  user(id: ID!): User
  posts: [Post!]!
}

type Mutation {
  createUser(name: String!, email: String!): User!
  createPost(title: String!, content: String!, authorId: ID!): Post!
  deleteUser(id: ID!): Boolean!
}

type Subscription {
  postCreated: Post!
}
```

### GraphQL Query Examples

```graphql
# Get only what you need
query {
  user(id: "1") {
    name
    email
    posts {
      title
    }
  }
}

# Mutation
mutation {
  createUser(name: "John", email: "john@example.com") {
    id
    name
  }
}
```

### GraphQL Setup Commands

```bash
# Apollo Server (most popular)
npm install @apollo/server graphql

# Type definitions helper
npm install --save-dev @graphql-codegen/cli

# Alternative: GraphQL Yoga
npm install graphql-yoga graphql

# Alternative: Mercurius (Fastify)
npm install mercurius graphql

# Install GraphQL types
npm install --save-dev @types/graphql
```

### GraphQL Server Example (TypeScript + Apollo)

```typescript
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Query {
    users: [User!]!
    user(id: ID!): User
  }

  type Mutation {
    createUser(name: String!, email: String!): User!
  }
`;

const resolvers = {
  Query: {
    users: () => db.getUsers(),
    user: (_: any, { id }: { id: string }) => db.getUserById(id),
  },
  Mutation: {
    createUser: (_: any, args: { name: string; email: string }) => {
      return db.createUser(args);
    },
  },
};

const server = new ApolloServer({ typeDefs, resolvers });
const { url } = await startStandaloneServer(server, { listen: { port: 4000 } });
console.log(`GraphQL server ready at ${url}`);
```

---

## 8. WebSocket — Real-Time Communication

### What is WebSocket?

**WebSocket** is a protocol providing **full-duplex** (two-way) communication over a single persistent TCP connection. Unlike HTTP (request-response), WebSocket allows the server to push data to the client at any time.

### HTTP vs WebSocket

| Aspect | HTTP | WebSocket |
|--------|------|-----------|
| Connection | New connection per request | Persistent connection |
| Direction | Client → Server (request-response) | Bidirectional (full-duplex) |
| Overhead | Headers on every request | Minimal after handshake |
| Use case | CRUD operations | Real-time (chat, games, live data) |
| Protocol | `http://` / `https://` | `ws://` / `wss://` |

### WebSocket Handshake

```
Client: GET /chat HTTP/1.1
        Upgrade: websocket
        Connection: Upgrade

Server: HTTP/1.1 101 Switching Protocols
        Upgrade: websocket
        Connection: Upgrade

--- Connection established, bidirectional messages flow ---
```

### WebSocket Use Cases

- Chat applications
- Live notifications
- Real-time dashboards
- Multiplayer games
- Live sports scores
- Stock tickers
- Collaborative editing (Google Docs)

### WebSocket Setup Commands

```bash
# Socket.IO (most popular, with fallbacks)
npm install socket.io
npm install --save-dev @types/socket.io

# Client library
npm install socket.io-client

# Native WebSocket library (ws)
npm install ws
npm install --save-dev @types/ws
```

### WebSocket Example (TypeScript + Socket.IO)

```typescript
import { createServer } from "http";
import { Server } from "socket.io";

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: { origin: "*" },
});

io.on("connection", (socket) => {
  console.log(`Client connected: ${socket.id}`);

  // Listen for messages
  socket.on("message", (data) => {
    console.log("Received:", data);
    // Broadcast to all other clients
    socket.broadcast.emit("message", data);
  });

  // Join a room
  socket.on("joinRoom", (room: string) => {
    socket.join(room);
    io.to(room).emit("notification", `${socket.id} joined ${room}`);
  });

  // Disconnect
  socket.on("disconnect", () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

httpServer.listen(3001, () => console.log("WebSocket server on port 3001"));
```

---

## 9. Architecture — Monolith vs Microservices

### Monolith Architecture

A **monolith** is a single application where all components (UI, business logic, database access) are packaged together as one unit.

```
┌─────────────────────────────────────────┐
│              MONOLITH APP               │
├─────────────────────────────────────────┤
│  ┌─────────┐  ┌──────────┐  ┌───────┐  │
│  │  Users  │  │  Orders  │  │ Payments│ │
│  │ Module  │  │  Module  │  │ Module │  │
│  └────┬────┘  └────┬─────┘  └───┬───┘  │
│       └─────────────┼────────────┘      │
│              ┌──────┴──────┐            │
│              │  Database   │            │
│              └─────────────┘            │
└─────────────────────────────────────────┘
```

### Microservices Architecture

**Microservices** splits the application into small, independent services that communicate over the network.

```
┌──────────┐    ┌──────────┐    ┌──────────────┐
│  Users   │    │  Orders  │    │   Payments   │
│ Service  │    │ Service  │    │   Service    │
│  :3001   │    │  :3002   │    │    :3003     │
└────┬─────┘    └────┬─────┘    └──────┬───────┘
     │               │                 │
┌────┴────┐    ┌─────┴────┐    ┌──────┴───────┐
│PostgreSQL│    │ MongoDB  │    │    Redis     │
└─────────┘    └──────────┘    └──────────────┘
         \          |           /
          \         |          /
     ┌─────────────────────────────┐
     │       API Gateway           │
     │    (Routes requests)        │
     └─────────────────────────────┘
                    |
              ┌─────┴─────┐
              │   Client   │
              └───────────┘
```

### Monolith vs Microservices Comparison

| Aspect | Monolith | Microservices |
|--------|----------|---------------|
| Deployment | Single unit | Independent services |
| Scaling | Scale entire app | Scale individual services |
| Development | Simple to start | Complex infrastructure |
| Database | Shared database | Database per service |
| Communication | Function calls | HTTP/gRPC/Message Queue |
| Failure | Single point of failure | Isolated failures |
| Team size | Small teams | Large distributed teams |
| Testing | Easier end-to-end | Complex integration testing |
| Best for | MVPs, small apps | Large-scale production systems |

### When to Use What

| Choose **Monolith** when: | Choose **Microservices** when: |
|---------------------------|-------------------------------|
| Starting a new project | System is large and complex |
| Small team (1-5 devs) | Multiple teams work independently |
| Simple domain | Need independent scaling |
| Quick iteration needed | Different tech stacks per service |
| MVP/Prototype phase | High availability required |

### Communication Between Microservices

| Pattern | Type | Use Case |
|---------|------|----------|
| **REST/HTTP** | Synchronous | Simple request-response |
| **gRPC** | Synchronous | High-performance, internal |
| **Message Queue** (RabbitMQ, Kafka) | Asynchronous | Event-driven, decoupled |
| **Redis Pub/Sub** | Asynchronous | Real-time notifications |

---

## 10. PostgreSQL — Relational Database

### What is PostgreSQL?

**PostgreSQL** (Postgres) is a powerful, open-source **relational database** (RDBMS). It uses **SQL** (Structured Query Language) and supports ACID transactions, complex queries, and JSON data.

### When to Use PostgreSQL

- Structured data with relationships (users, orders, products)
- Need for complex queries (JOINs, aggregations)
- ACID transactions (banking, e-commerce)
- Data integrity is critical
- Reporting and analytics

### PostgreSQL vs MongoDB

| Aspect | PostgreSQL | MongoDB |
|--------|-----------|---------|
| Type | Relational (SQL) | Document (NoSQL) |
| Schema | Fixed (tables, columns) | Flexible (JSON-like) |
| Relationships | JOINs (native) | Embedding / $lookup |
| Transactions | Full ACID | Multi-doc ACID (v4+) |
| Scaling | Vertical (primarily) | Horizontal (sharding) |
| Best for | Complex relations, transactions | Flexible schemas, rapid iteration |

### PostgreSQL Setup Commands

```bash
# Install PostgreSQL driver for Node.js
npm install pg
npm install --save-dev @types/pg

# Install query builder (Knex.js)
npm install knex pg

# Install ORM (Prisma — recommended)
npm install prisma --save-dev
npm install @prisma/client
npx prisma init

# Install ORM (TypeORM)
npm install typeorm reflect-metadata pg
npm install --save-dev @types/node

# Install ORM (Drizzle — lightweight)
npm install drizzle-orm pg
npm install --save-dev drizzle-kit @types/pg

# Prisma workflow
npx prisma init                    # Initialize Prisma
npx prisma db push                 # Push schema to DB
npx prisma migrate dev             # Create and run migration
npx prisma generate                # Generate client
npx prisma studio                  # Visual DB browser
```

### PostgreSQL Connection Example (TypeScript)

```typescript
import { Pool } from "pg";

const pool = new Pool({
  host: "localhost",
  port: 5432,
  database: "city_db",
  user: "postgres",
  password: "password",
});

// Query
const result = await pool.query("SELECT * FROM users WHERE id = $1", [userId]);
console.log(result.rows);

// Transaction
const client = await pool.connect();
try {
  await client.query("BEGIN");
  await client.query("INSERT INTO users(name, email) VALUES($1, $2)", ["John", "john@mail.com"]);
  await client.query("INSERT INTO profiles(user_id, bio) VALUES($1, $2)", [1, "Hello"]);
  await client.query("COMMIT");
} catch (e) {
  await client.query("ROLLBACK");
  throw e;
} finally {
  client.release();
}
```

### Essential SQL Commands

```sql
-- Create table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  role VARCHAR(20) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT NOW()
);

-- CRUD
INSERT INTO users (name, email) VALUES ('John', 'john@mail.com');
SELECT * FROM users WHERE role = 'admin';
UPDATE users SET name = 'Jane' WHERE id = 1;
DELETE FROM users WHERE id = 1;

-- Relationships
SELECT u.name, o.total
FROM users u
JOIN orders o ON u.id = o.user_id
WHERE o.total > 100;

-- Aggregation
SELECT role, COUNT(*) as count FROM users GROUP BY role;

-- Indexing
CREATE INDEX idx_users_email ON users(email);
```

---

## 11. MongoDB — NoSQL Document Database

### What is MongoDB?

**MongoDB** is a NoSQL **document database** that stores data in flexible, JSON-like documents (BSON). No fixed schema — each document can have different fields.

### When to Use MongoDB

- Flexible/evolving schema
- Hierarchical or nested data
- High write throughput
- Rapid prototyping
- Content management systems
- Real-time analytics
- IoT data

### MongoDB Setup Commands

```bash
# Install MongoDB driver
npm install mongodb
npm install --save-dev @types/mongodb

# Install Mongoose (ODM — recommended)
npm install mongoose
npm install --save-dev @types/mongoose

# Install Prisma with MongoDB
npx prisma init --datasource-provider mongodb

# MongoDB Shell commands
mongosh                          # Open shell
show dbs                         # List databases
use city_db                      # Switch/create database
show collections                 # List collections
db.users.find()                  # Find all documents
db.users.insertOne({name:"Jo"})  # Insert document
```

### MongoDB Connection Example (TypeScript + Mongoose)

```typescript
import mongoose, { Schema, model } from "mongoose";

// Connect
await mongoose.connect("mongodb://localhost:27017/city_db");

// Define Schema
const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ["admin", "user"], default: "user" },
  posts: [{ type: Schema.Types.ObjectId, ref: "Post" }],
  createdAt: { type: Date, default: Date.now },
});

// Create Model
const User = model("User", userSchema);

// CRUD Operations
const user = await User.create({ name: "John", email: "john@mail.com" });
const users = await User.find({ role: "admin" });
await User.findByIdAndUpdate(id, { name: "Jane" });
await User.findByIdAndDelete(id);

// Populate (like JOIN)
const userWithPosts = await User.findById(id).populate("posts");

// Aggregation pipeline
const stats = await User.aggregate([
  { $match: { role: "user" } },
  { $group: { _id: "$role", count: { $sum: 1 } } },
]);
```

---

## 12. Redis — In-Memory Data Store

### What is Redis?

**Redis** (Remote Dictionary Server) is an in-memory key-value data store. It's extremely fast because data lives in RAM. Used for caching, sessions, real-time features, and message brokering.

### Redis Use Cases

| Use Case | Description |
|----------|-------------|
| **Caching** | Cache DB queries, API responses |
| **Session Store** | Store user sessions |
| **Rate Limiting** | Track request counts per user/IP |
| **Pub/Sub** | Real-time messaging between services |
| **Queue** | Job/task queue (with Bull/BullMQ) |
| **Leaderboards** | Sorted sets for rankings |
| **Real-time Analytics** | Counters, HyperLogLog |

### Redis Data Types

| Type | Description | Example |
|------|-------------|---------|
| **String** | Simple key-value | `SET name "John"` |
| **Hash** | Object/map | `HSET user:1 name "John" age 30` |
| **List** | Ordered list | `LPUSH queue "task1"` |
| **Set** | Unique values | `SADD tags "node" "typescript"` |
| **Sorted Set** | Scored unique values | `ZADD leaderboard 100 "player1"` |
| **Stream** | Append-only log | Event sourcing |

### Redis Setup Commands

```bash
# Install Redis client (ioredis — recommended)
npm install ioredis
npm install --save-dev @types/ioredis

# Alternative: official node-redis
npm install redis

# Install Bull (Redis-based job queue)
npm install bullmq ioredis

# Redis CLI commands
redis-cli                        # Open CLI
SET key "value"                  # Set a key
GET key                          # Get a key
DEL key                          # Delete a key
EXPIRE key 3600                  # Set TTL (seconds)
TTL key                          # Check remaining time
KEYS *                           # List all keys (dev only!)
FLUSHALL                         # Clear everything (dangerous!)
```

### Redis Example (TypeScript + ioredis)

```typescript
import Redis from "ioredis";

const redis = new Redis({
  host: "localhost",
  port: 6379,
  password: undefined, // set if required
});

// Basic caching
await redis.set("user:1", JSON.stringify({ name: "John" }), "EX", 3600); // expires in 1hr
const cached = await redis.get("user:1");
const user = cached ? JSON.parse(cached) : null;

// Cache-aside pattern
async function getUserById(id: string) {
  const cached = await redis.get(`user:${id}`);
  if (cached) return JSON.parse(cached);

  const user = await db.query("SELECT * FROM users WHERE id = $1", [id]);
  await redis.set(`user:${id}`, JSON.stringify(user), "EX", 3600);
  return user;
}

// Rate limiting
async function isRateLimited(ip: string): Promise<boolean> {
  const key = `ratelimit:${ip}`;
  const count = await redis.incr(key);
  if (count === 1) await redis.expire(key, 60); // 60 second window
  return count > 100; // 100 requests per minute
}

// Pub/Sub
const subscriber = new Redis();
const publisher = new Redis();

subscriber.subscribe("notifications");
subscriber.on("message", (channel, message) => {
  console.log(`Received on ${channel}: ${message}`);
});

publisher.publish("notifications", JSON.stringify({ type: "new_order", id: 123 }));
```

---

## 13. Project Setup & Commands

### Complete Project Initialization

```bash
# 1. Create project and initialize
mkdir city-backend && cd city-backend
npm init -y

# 2. Install TypeScript and configuration
npm install --save-dev typescript @types/node ts-node tsx nodemon
npx tsc --init

# 3. Install Express (REST API)
npm install express cors helmet morgan dotenv
npm install --save-dev @types/express @types/cors @types/morgan

# 4. Install GraphQL (Apollo Server)
npm install @apollo/server graphql

# 5. Install WebSocket (Socket.IO)
npm install socket.io
npm install --save-dev @types/socket.io

# 6. Install PostgreSQL
npm install pg
npm install --save-dev @types/pg
# OR with Prisma:
npm install --save-dev prisma
npm install @prisma/client
npx prisma init

# 7. Install MongoDB (Mongoose)
npm install mongoose
npm install --save-dev @types/mongoose

# 8. Install Redis
npm install ioredis
npm install --save-dev @types/ioredis

# 9. Install utilities
npm install zod                    # Validation
npm install jsonwebtoken bcrypt    # Auth
npm install --save-dev @types/jsonwebtoken @types/bcrypt
npm install uuid                   # Unique IDs
npm install pino                   # Logging (fast)
npm install --save-dev jest @types/jest ts-jest  # Testing

# 10. Install dev tools
npm install --save-dev eslint prettier
npm install --save-dev @typescript-eslint/parser @typescript-eslint/eslint-plugin
```

### package.json Scripts

```json
{
  "scripts": {
    "build": "tsc",
    "start": "node dist/index.js",
    "dev": "tsx watch src/index.ts",
    "dev:nodemon": "nodemon --exec tsx src/index.ts",
    "lint": "eslint src --ext .ts",
    "format": "prettier --write \"src/**/*.ts\"",
    "test": "jest",
    "test:watch": "jest --watch",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev",
    "prisma:studio": "prisma studio"
  }
}
```

### Docker Commands (For Databases)

```bash
# Run PostgreSQL
docker run -d --name postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=city_db \
  -p 5432:5432 postgres:16

# Run MongoDB
docker run -d --name mongodb \
  -p 27017:27017 mongo:7

# Run Redis
docker run -d --name redis \
  -p 6379:6379 redis:7

# Docker Compose (all at once)
docker-compose up -d

# Stop all
docker-compose down
```

### docker-compose.yml

```yaml
version: "3.9"
services:
  postgres:
    image: postgres:16
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
      POSTGRES_DB: city_db
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  mongodb:
    image: mongo:7
    ports:
      - "27017:27017"
    volumes:
      - mongodata:/data/db

  redis:
    image: redis:7
    ports:
      - "6379:6379"

volumes:
  pgdata:
  mongodata:
```

---

## 14. Project Structure

```
city-backend/
├── src/
│   ├── index.ts                    # App entry point
│   ├── app.ts                      # Express app setup
│   ├── config/
│   │   ├── env.ts                  # Environment variables
│   │   ├── database.ts             # DB connections
│   │   └── redis.ts                # Redis connection
│   ├── modules/                    # Feature modules
│   │   ├── users/
│   │   │   ├── user.controller.ts  # Route handlers
│   │   │   ├── user.service.ts     # Business logic
│   │   │   ├── user.repository.ts  # Database queries
│   │   │   ├── user.model.ts       # Schema/types
│   │   │   ├── user.routes.ts      # Route definitions
│   │   │   └── user.validation.ts  # Input validation
│   │   ├── orders/
│   │   └── payments/
│   ├── graphql/
│   │   ├── schema.ts               # Type definitions
│   │   ├── resolvers/              # Resolver functions
│   │   └── dataloaders/            # N+1 prevention
│   ├── websocket/
│   │   ├── index.ts                # Socket.IO setup
│   │   └── handlers/               # Event handlers
│   ├── middleware/
│   │   ├── auth.ts                 # JWT authentication
│   │   ├── errorHandler.ts         # Global error handler
│   │   ├── rateLimiter.ts          # Rate limiting
│   │   └── validation.ts           # Request validation
│   ├── shared/
│   │   ├── types/                  # Shared TypeScript types
│   │   ├── utils/                  # Helper functions
│   │   └── constants/              # App constants
│   └── microservices/              # Microservice implementations
│       ├── gateway/                # API Gateway
│       ├── user-service/
│       ├── order-service/
│       └── notification-service/
├── prisma/
│   └── schema.prisma               # Prisma schema
├── tests/
│   ├── unit/
│   └── integration/
├── dist/                            # Compiled output
├── .env                             # Environment variables
├── .env.example                     # Env template
├── .eslintrc.json                   # ESLint config
├── .prettierrc                      # Prettier config
├── docker-compose.yml               # Docker services
├── Dockerfile                       # App container
├── tsconfig.json                    # TypeScript config
├── package.json
├── LICENSE
└── README.md
```

---

## 15. Environment Variables

Create a `.env` file:

```env
# Server
NODE_ENV=development
PORT=3000

# PostgreSQL
DATABASE_URL=postgresql://postgres:password@localhost:5432/city_db

# MongoDB
MONGODB_URI=mongodb://localhost:27017/city_db

# Redis
REDIS_URL=redis://localhost:6379

# JWT
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=7d

# GraphQL
GRAPHQL_PATH=/graphql

# WebSocket
WS_PORT=3001
```

---

## 16. Quick Revision Cheat Sheet

### One-Liner Definitions

| Term | Definition |
|------|-----------|
| **Web** | System of interconnected resources accessed via HTTP over the Internet |
| **Server** | A machine that listens for requests and sends responses |
| **API** | A contract defining how software components communicate |
| **REST** | Architecture style using HTTP methods on resource URLs |
| **GraphQL** | Query language where the client specifies the data shape |
| **WebSocket** | Persistent bidirectional connection for real-time communication |
| **Node.js** | JavaScript runtime (V8 engine) for server-side execution |
| **TypeScript** | JavaScript + static types, compiled to JS |
| **PostgreSQL** | Relational database (SQL, tables, ACID transactions) |
| **MongoDB** | Document database (NoSQL, flexible JSON-like documents) |
| **Redis** | In-memory key-value store (caching, pub/sub, queues) |
| **Monolith** | Single deployable application with all features together |
| **Microservices** | Distributed small services communicating over network |
| **Middleware** | Functions that execute between request and response |
| **ORM** | Object-Relational Mapping — code objects ↔ database rows |
| **JWT** | JSON Web Token — stateless authentication token |
| **CORS** | Cross-Origin Resource Sharing — browser security policy |

### Command Quick Reference

```bash
# Node & npm
node --version                   # Check Node version
npm init -y                      # Init project
npm install <pkg>                # Install package
npm install -D <pkg>             # Install dev dependency
npm run <script>                 # Run script

# TypeScript
npx tsc --init                   # Create tsconfig.json
npx tsc                          # Compile
npx tsc --watch                  # Compile on change
npx tsx src/index.ts             # Run TS directly

# Prisma (PostgreSQL ORM)
npx prisma init                  # Initialize
npx prisma migrate dev           # Migration
npx prisma generate              # Generate client
npx prisma studio                # GUI

# Docker
docker-compose up -d             # Start services
docker-compose down              # Stop services
docker ps                        # List running containers
docker logs <container>          # View logs

# Git
git init                         # Init repo
git add .                        # Stage all
git commit -m "message"          # Commit
git push origin main             # Push
```

### Architecture Decision Guide

```
Start here → Is your project small/new?
  ├── YES → Use MONOLITH
  └── NO → Is it complex with multiple teams?
        ├── YES → Use MICROSERVICES
        └── NO → Use MONOLITH (split later)

Need real-time? → WebSocket
Need flexible queries? → GraphQL
Need simple CRUD? → REST API
Need both? → REST + WebSocket (or GraphQL + Subscriptions)

Structured data + relationships? → PostgreSQL
Flexible/nested data? → MongoDB
Need caching/speed? → Redis
Need all? → Use each for its strength!
```

---

## 17. Authentication & Authorization (JWT)

### Authentication vs Authorization

| Concept | Question it answers | Example |
|---------|-------------------|---------|
| **Authentication (AuthN)** | "Who are you?" | Login with email/password |
| **Authorization (AuthZ)** | "What can you do?" | Admin can delete, user cannot |

### JWT (JSON Web Token)

A JWT is a self-contained token with three parts separated by dots:

```
Header.Payload.Signature

eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiIxMjMiLCJyb2xlIjoiYWRtaW4ifQ.signature
```

| Part | Contains | Example |
|------|----------|---------|
| **Header** | Algorithm + token type | `{"alg":"HS256","typ":"JWT"}` |
| **Payload** | Claims (user data) | `{"userId":"123","role":"admin","exp":1234567890}` |
| **Signature** | Verification hash | `HMACSHA256(header + "." + payload, secret)` |

### JWT Flow

```
1. Client sends credentials  →  POST /api/auth/login { email, password }
2. Server verifies credentials → Checks DB, compares hashed password
3. Server creates JWT         → Signs token with secret key
4. Server returns JWT         → { token: "eyJ..." }
5. Client stores JWT          → localStorage / httpOnly cookie
6. Client sends JWT           → Authorization: Bearer eyJ...
7. Server verifies JWT        → Middleware checks signature + expiry
8. Server returns data        → If valid, process request
```

### JWT Implementation (TypeScript)

```typescript
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { Request, Response, NextFunction } from "express";

const JWT_SECRET = process.env.JWT_SECRET!;
const JWT_EXPIRES_IN = "7d";

// Register
async function register(req: Request, res: Response) {
  const { email, password, name } = req.body;
  const hashedPassword = await bcrypt.hash(password, 12); // 12 salt rounds
  const user = await db.createUser({ email, password: hashedPassword, name });
  const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
  res.status(201).json({ token, user: { id: user.id, name, email } });
}

// Login
async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  const user = await db.findUserByEmail(email);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
  res.json({ token });
}

// Auth Middleware
interface AuthRequest extends Request {
  user?: { userId: string; role: string };
}

function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "No token provided" });
  }
  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; role: string };
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}

// Authorization Middleware (Role-based)
function authorize(...roles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Forbidden" });
    }
    next();
  };
}

// Usage
app.get("/api/v1/admin/users", authenticate, authorize("admin"), getUsers);
```

### Refresh Token Pattern

```typescript
// Access Token: short-lived (15min), stored in memory
// Refresh Token: long-lived (7d), stored in httpOnly cookie

async function refreshToken(req: Request, res: Response) {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) return res.status(401).json({ error: "No refresh token" });

  try {
    const decoded = jwt.verify(refreshToken, REFRESH_SECRET) as { userId: string };
    const user = await db.findUserById(decoded.userId);
    const newAccessToken = jwt.sign(
      { userId: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: "15m" }
    );
    res.json({ accessToken: newAccessToken });
  } catch {
    res.status(401).json({ error: "Invalid refresh token" });
  }
}
```

### OAuth 2.0 Flow (Third-Party Login)

```
┌────────┐     ┌──────────┐     ┌─────────────┐
│  User  │     │ Your App │     │  Google/GH   │
└───┬────┘     └────┬─────┘     └──────┬──────┘
    │  Click Login   │                  │
    │───────────────>│                  │
    │                │  Redirect to     │
    │                │  OAuth Provider  │
    │<───────────────│─────────────────>│
    │  User consents │                  │
    │───────────────────────────────────>│
    │                │  Auth Code       │
    │                │<─────────────────│
    │                │  Exchange code   │
    │                │  for token       │
    │                │─────────────────>│
    │                │  Access Token    │
    │                │<─────────────────│
    │  JWT + Session │                  │
    │<───────────────│                  │
```

---

## 18. Middleware — Deep Dive

### What is Middleware?

Middleware are functions that have access to the **request**, **response**, and the **next** function. They execute in order (pipeline) and can:
- Execute code
- Modify request/response
- End the request-response cycle
- Call the next middleware

### Middleware Execution Flow

```
Request → [Logger] → [CORS] → [Auth] → [Validation] → [Route Handler] → Response
                                  ↓ (if fails)
                              [Error Handler] → Error Response
```

### Common Middleware Types

```typescript
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

const app = express();

// 1. Security headers
app.use(helmet());

// 2. CORS (Cross-Origin Resource Sharing)
app.use(cors({
  origin: ["http://localhost:3000", "https://yourapp.com"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));

// 3. Body parsing
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// 4. Logging
app.use(morgan("dev")); // dev | combined | short

// 5. Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per windowMs
  message: { error: "Too many requests" },
});
app.use("/api", limiter);

// 6. Custom middleware
app.use((req, res, next) => {
  req.requestTime = Date.now();
  next();
});

// 7. Error handling (must be last, with 4 params)
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal Server Error" });
});
```

### Middleware Setup Commands

```bash
npm install cors helmet morgan express-rate-limit compression cookie-parser
npm install --save-dev @types/cors @types/morgan @types/compression @types/cookie-parser
```

---

## 19. Error Handling — Production Patterns

### Error Handling Strategy

```typescript
// Custom error class
class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational = true
  ) {
    super(message);
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

// Specific errors
class NotFoundError extends AppError {
  constructor(resource: string) {
    super(404, `${resource} not found`);
  }
}

class ValidationError extends AppError {
  constructor(message: string) {
    super(400, message);
  }
}

class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized") {
    super(401, message);
  }
}

class ForbiddenError extends AppError {
  constructor(message = "Forbidden") {
    super(403, message);
  }
}

// Global error handler middleware
function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.message,
    });
  }

  // Unexpected errors (programming bugs)
  console.error("UNEXPECTED ERROR:", err);
  res.status(500).json({
    success: false,
    error: process.env.NODE_ENV === "production"
      ? "Internal Server Error"
      : err.message,
  });
}

// Async wrapper (eliminates try-catch in every route)
function asyncHandler(fn: Function) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

// Usage
app.get("/api/users/:id", asyncHandler(async (req: Request, res: Response) => {
  const user = await db.findUserById(req.params.id);
  if (!user) throw new NotFoundError("User");
  res.json({ success: true, data: user });
}));

app.use(errorHandler);
```

---

## 20. Input Validation — Zod

### What is Zod?

**Zod** is a TypeScript-first schema validation library. It validates data at runtime and infers TypeScript types from schemas.

```bash
npm install zod
```

### Zod Validation Examples

```typescript
import { z } from "zod";

// Define schema
const createUserSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(8).max(100),
  age: z.number().int().min(18).max(120).optional(),
  role: z.enum(["admin", "user"]).default("user"),
  tags: z.array(z.string()).max(10).optional(),
});

// Infer TypeScript type from schema
type CreateUserInput = z.infer<typeof createUserSchema>;
// Result: { name: string; email: string; password: string; age?: number; role: "admin"|"user"; tags?: string[] }

// Validate
const result = createUserSchema.safeParse(req.body);
if (!result.success) {
  return res.status(400).json({ errors: result.error.flatten().fieldErrors });
}
const validData = result.data; // fully typed!

// Validation middleware factory
function validate(schema: z.ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        success: false,
        errors: result.error.flatten().fieldErrors,
      });
    }
    req.body = result.data;
    next();
  };
}

// Usage
app.post("/api/users", validate(createUserSchema), createUser);

// Query params validation
const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  sort: z.enum(["name", "email", "createdAt"]).default("createdAt"),
  order: z.enum(["asc", "desc"]).default("desc"),
});

// Params validation
const idParamSchema = z.object({
  id: z.string().uuid(),
});
```

---

## 21. Prisma — Database ORM (Complete Guide)

### What is Prisma?

**Prisma** is a next-generation TypeScript ORM. It provides type-safe database access, auto-generated queries, and a visual database browser.

### Prisma Setup

```bash
npm install --save-dev prisma
npm install @prisma/client
npx prisma init                      # Creates prisma/schema.prisma + .env
```

### Prisma Schema (prisma/schema.prisma)

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// User model
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  name      String
  password  String
  role      Role     @default(USER)
  avatar    String?
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")

  // Relations
  posts     Post[]
  profile   Profile?
  orders    Order[]

  @@map("users") // table name in DB
}

model Profile {
  id     String @id @default(uuid())
  bio    String?
  phone  String?
  userId String @unique @map("user_id")
  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("profiles")
}

model Post {
  id        String   @id @default(uuid())
  title     String
  content   String
  published Boolean  @default(false)
  authorId  String   @map("author_id")
  author    User     @relation(fields: [authorId], references: [id], onDelete: Cascade)
  tags      Tag[]
  createdAt DateTime @default(now()) @map("created_at")

  @@index([authorId])
  @@map("posts")
}

model Tag {
  id    String @id @default(uuid())
  name  String @unique
  posts Post[]

  @@map("tags")
}

model Order {
  id        String      @id @default(uuid())
  total     Decimal     @db.Decimal(10, 2)
  status    OrderStatus @default(PENDING)
  userId    String      @map("user_id")
  user      User        @relation(fields: [userId], references: [id])
  items     OrderItem[]
  createdAt DateTime    @default(now()) @map("created_at")

  @@map("orders")
}

model OrderItem {
  id       String @id @default(uuid())
  name     String
  quantity Int
  price    Decimal @db.Decimal(10, 2)
  orderId  String  @map("order_id")
  order    Order   @relation(fields: [orderId], references: [id], onDelete: Cascade)

  @@map("order_items")
}

enum Role {
  USER
  ADMIN
  MODERATOR
}

enum OrderStatus {
  PENDING
  PROCESSING
  SHIPPED
  DELIVERED
  CANCELLED
}
```

### Prisma Commands

```bash
npx prisma generate              # Generate client from schema
npx prisma migrate dev           # Create migration + apply
npx prisma migrate dev --name init  # Named migration
npx prisma migrate deploy        # Apply migrations (production)
npx prisma migrate reset         # Reset DB + re-apply all migrations
npx prisma db push               # Push schema without migration
npx prisma db pull               # Pull existing DB into schema
npx prisma db seed               # Run seed script
npx prisma studio                # Visual DB editor (localhost:5555)
npx prisma format                # Format schema file
```

### Prisma Client Usage (TypeScript)

```typescript
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// CREATE
const user = await prisma.user.create({
  data: { name: "John", email: "john@mail.com", password: hashedPw },
});

// READ
const users = await prisma.user.findMany({
  where: { role: "USER" },
  select: { id: true, name: true, email: true },
  orderBy: { createdAt: "desc" },
  skip: 0,
  take: 20,
});

const user = await prisma.user.findUnique({
  where: { id: userId },
  include: { posts: true, profile: true }, // eager load relations
});

// UPDATE
const updated = await prisma.user.update({
  where: { id: userId },
  data: { name: "Jane" },
});

// DELETE
await prisma.user.delete({ where: { id: userId } });

// TRANSACTION
const [user, order] = await prisma.$transaction([
  prisma.user.create({ data: userData }),
  prisma.order.create({ data: orderData }),
]);

// AGGREGATION
const stats = await prisma.order.aggregate({
  _count: true,
  _sum: { total: true },
  _avg: { total: true },
  where: { status: "DELIVERED" },
});

// GROUP BY
const byRole = await prisma.user.groupBy({
  by: ["role"],
  _count: true,
});
```

---

## 22. Security Best Practices

### OWASP Top 10 Protection

| Vulnerability | Protection |
|---------------|-----------|
| **Injection** | Parameterized queries, ORM, input validation |
| **Broken Auth** | Strong passwords, JWT expiry, rate limiting |
| **Sensitive Data Exposure** | HTTPS, encrypt at rest, don't log secrets |
| **XXE** | Disable XML parsing or use JSON |
| **Broken Access Control** | Role-based middleware, verify ownership |
| **Misconfiguration** | Helmet headers, disable debug in prod |
| **XSS** | Sanitize output, CSP headers |
| **Insecure Deserialization** | Validate all input with Zod |
| **Known Vulnerabilities** | `npm audit`, update dependencies |
| **Insufficient Logging** | Log auth events, errors, suspicious activity |

### Security Implementation

```typescript
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";

// Security headers
app.use(helmet());

// CORS
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(","),
  credentials: true,
}));

// Rate limiting
app.use("/api/auth", rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5, // 5 login attempts per 15 min
}));

// Prevent parameter pollution
app.use(express.json({ limit: "10kb" })); // limit body size

// Sanitize (prevent NoSQL injection for MongoDB)
// npm install express-mongo-sanitize
import mongoSanitize from "express-mongo-sanitize";
app.use(mongoSanitize());

// Password hashing
import bcrypt from "bcrypt";
const SALT_ROUNDS = 12;
const hash = await bcrypt.hash(password, SALT_ROUNDS);
const isMatch = await bcrypt.compare(inputPassword, storedHash);

// Environment variables
// NEVER hardcode secrets. Use .env + dotenv
import dotenv from "dotenv";
dotenv.config();
```

### Security Commands

```bash
npm install helmet cors express-rate-limit bcrypt dotenv
npm install --save-dev @types/bcrypt
npm audit                         # Check vulnerabilities
npm audit fix                     # Auto-fix
npm outdated                      # Check for updates
```

---

## 23. Testing — Jest & Supertest

### Testing Pyramid

```
       /\
      /  \       End-to-End (E2E) — Few, slow, expensive
     /    \      Cypress, Playwright
    /──────\
   /        \    Integration — Medium amount
  /          \   Supertest, test DB
 /────────────\
/              \ Unit — Many, fast, cheap
/________________\ Jest, isolated functions
```

### Testing Setup

```bash
npm install --save-dev jest @types/jest ts-jest supertest @types/supertest
npx ts-jest config:init          # Creates jest.config.js
```

### jest.config.ts

```typescript
export default {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/tests"],
  testMatch: ["**/*.test.ts"],
  coverageDirectory: "coverage",
  collectCoverageFrom: ["src/**/*.ts", "!src/**/*.d.ts"],
};
```

### Unit Test Example

```typescript
// tests/unit/user.service.test.ts
import { UserService } from "../../src/modules/users/user.service";

describe("UserService", () => {
  let service: UserService;

  beforeEach(() => {
    service = new UserService(mockRepository);
  });

  describe("createUser", () => {
    it("should create a user with hashed password", async () => {
      const input = { name: "John", email: "john@mail.com", password: "12345678" };
      const result = await service.createUser(input);

      expect(result).toHaveProperty("id");
      expect(result.email).toBe(input.email);
      expect(result.password).not.toBe(input.password); // hashed
    });

    it("should throw if email already exists", async () => {
      mockRepository.findByEmail.mockResolvedValue({ id: "1" });
      const input = { name: "John", email: "exists@mail.com", password: "12345678" };

      await expect(service.createUser(input)).rejects.toThrow("Email already exists");
    });
  });
});
```

### Integration Test Example (Supertest)

```typescript
// tests/integration/users.test.ts
import request from "supertest";
import { app } from "../../src/app";

describe("POST /api/v1/users", () => {
  it("should create a user and return 201", async () => {
    const res = await request(app)
      .post("/api/v1/users")
      .send({ name: "John", email: "john@test.com", password: "12345678" })
      .expect(201);

    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveProperty("id");
    expect(res.body.data.email).toBe("john@test.com");
  });

  it("should return 400 for invalid email", async () => {
    const res = await request(app)
      .post("/api/v1/users")
      .send({ name: "John", email: "invalid", password: "12345678" })
      .expect(400);

    expect(res.body.success).toBe(false);
  });

  it("should return 401 without auth token", async () => {
    await request(app)
      .get("/api/v1/users")
      .expect(401);
  });
});
```

### Test Commands

```bash
npm test                          # Run all tests
npm test -- --watch              # Watch mode
npm test -- --coverage           # Coverage report
npm test -- --testPathPattern=users  # Run specific tests
```

---

## 24. Logging — Pino & Winston

### Why Structured Logging?

Structured logs (JSON) are machine-parseable and work with log aggregation tools (ELK, Datadog, CloudWatch).

```bash
# Pino (fast, recommended for production)
npm install pino pino-pretty
npm install --save-dev @types/pino

# Winston (feature-rich alternative)
npm install winston
```

### Pino Logger Setup

```typescript
import pino from "pino";

const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  transport: process.env.NODE_ENV === "development"
    ? { target: "pino-pretty", options: { colorize: true } }
    : undefined,
});

// Usage
logger.info("Server started on port 3000");
logger.info({ userId: "123", action: "login" }, "User logged in");
logger.error({ err, requestId: req.id }, "Failed to process request");
logger.warn({ ip: req.ip, path: req.path }, "Rate limit exceeded");

// Request logging middleware
import { randomUUID } from "crypto";

app.use((req, res, next) => {
  req.id = randomUUID();
  const start = Date.now();
  res.on("finish", () => {
    logger.info({
      requestId: req.id,
      method: req.method,
      path: req.path,
      statusCode: res.statusCode,
      duration: Date.now() - start,
    });
  });
  next();
});
```

---

## 25. Deployment & DevOps

### Dockerfile

```dockerfile
# Multi-stage build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
EXPOSE 3000
USER node
CMD ["node", "dist/index.js"]
```

### CI/CD — GitHub Actions

```yaml
# .github/workflows/ci.yml
name: CI
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_PASSWORD: password
          POSTGRES_DB: test_db
        ports: ["5432:5432"]
      redis:
        image: redis:7
        ports: ["6379:6379"]

    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - run: npm run lint
      - run: npm test
        env:
          DATABASE_URL: postgresql://postgres:password@localhost:5432/test_db
          REDIS_URL: redis://localhost:6379
```

### Deployment Options

| Platform | Type | Best For |
|----------|------|----------|
| **Railway** | PaaS | Quick deploy, free tier |
| **Render** | PaaS | Auto-deploy from Git |
| **Fly.io** | Containers | Edge deployment |
| **AWS EC2** | IaaS | Full control |
| **AWS ECS/Fargate** | Containers | Production microservices |
| **Google Cloud Run** | Serverless containers | Auto-scaling |
| **DigitalOcean App Platform** | PaaS | Simple + affordable |
| **Vercel** | Serverless | API routes (small APIs) |

### Deployment Commands

```bash
# Docker
docker build -t city-backend .
docker run -p 3000:3000 --env-file .env city-backend

# Railway
npm install -g @railway/cli
railway login
railway init
railway up

# Fly.io
flyctl launch
flyctl deploy

# PM2 (Process Manager for VPS)
npm install -g pm2
pm2 start dist/index.js --name city-backend
pm2 startup                       # Auto-start on reboot
pm2 save                          # Save process list
pm2 logs                          # View logs
pm2 monit                         # Monitor
pm2 reload city-backend           # Zero-downtime reload
```

---

## 26. Design Patterns for Backend

### Repository Pattern

```typescript
// Separates data access from business logic
interface IUserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(data: CreateUserDto): Promise<User>;
  update(id: string, data: UpdateUserDto): Promise<User>;
  delete(id: string): Promise<void>;
}

class PrismaUserRepository implements IUserRepository {
  constructor(private prisma: PrismaClient) {}

  async findById(id: string) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  async create(data: CreateUserDto) {
    return this.prisma.user.create({ data });
  }

  async update(id: string, data: UpdateUserDto) {
    return this.prisma.user.update({ where: { id }, data });
  }

  async delete(id: string) {
    await this.prisma.user.delete({ where: { id } });
  }
}
```

### Service Layer Pattern

```typescript
// Business logic lives here (not in controllers)
class UserService {
  constructor(
    private userRepo: IUserRepository,
    private emailService: IEmailService,
    private cache: Redis,
  ) {}

  async createUser(input: CreateUserInput): Promise<User> {
    const existing = await this.userRepo.findByEmail(input.email);
    if (existing) throw new ConflictError("Email already registered");

    const hashedPassword = await bcrypt.hash(input.password, 12);
    const user = await this.userRepo.create({ ...input, password: hashedPassword });

    await this.emailService.sendWelcome(user.email, user.name);
    await this.cache.del("users:list"); // invalidate cache

    return user;
  }
}
```

### Controller Pattern

```typescript
// Thin controllers — only handle HTTP concerns
class UserController {
  constructor(private userService: UserService) {}

  create = asyncHandler(async (req: Request, res: Response) => {
    const data = createUserSchema.parse(req.body);
    const user = await this.userService.createUser(data);
    res.status(201).json({ success: true, data: user });
  });

  getById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = idParamSchema.parse(req.params);
    const user = await this.userService.getUserById(id);
    res.json({ success: true, data: user });
  });
}
```

### Dependency Injection (Simple)

```typescript
// src/container.ts — Wire up dependencies
import { PrismaClient } from "@prisma/client";
import Redis from "ioredis";

const prisma = new PrismaClient();
const redis = new Redis(process.env.REDIS_URL!);

const userRepository = new PrismaUserRepository(prisma);
const emailService = new EmailService();
const userService = new UserService(userRepository, emailService, redis);
const userController = new UserController(userService);

export { userController, prisma, redis };
```

---

## 27. Advanced TypeScript Patterns

### Discriminated Unions (for API responses)

```typescript
type ApiResult<T> =
  | { success: true; data: T }
  | { success: false; error: string; statusCode: number };

function handleResult<T>(result: ApiResult<T>) {
  if (result.success) {
    console.log(result.data); // TypeScript knows data exists
  } else {
    console.error(result.error); // TypeScript knows error exists
  }
}
```

### Branded Types (prevent mixing IDs)

```typescript
type UserId = string & { __brand: "UserId" };
type OrderId = string & { __brand: "OrderId" };

function createUserId(id: string): UserId {
  return id as UserId;
}

function getUser(id: UserId) { /* ... */ }
function getOrder(id: OrderId) { /* ... */ }

const userId = createUserId("abc");
getUser(userId);   // OK
// getOrder(userId); // ERROR — type mismatch
```

### Builder Pattern (for complex queries)

```typescript
class QueryBuilder<T> {
  private filters: Record<string, any> = {};
  private sortField?: string;
  private sortOrder: "asc" | "desc" = "asc";
  private pageSize = 20;
  private pageNum = 1;

  where(field: keyof T, value: any): this {
    this.filters[field as string] = value;
    return this;
  }

  orderBy(field: keyof T, order: "asc" | "desc" = "asc"): this {
    this.sortField = field as string;
    this.sortOrder = order;
    return this;
  }

  page(num: number, size: number): this {
    this.pageNum = num;
    this.pageSize = size;
    return this;
  }

  build() {
    return {
      where: this.filters,
      orderBy: this.sortField ? { [this.sortField]: this.sortOrder } : undefined,
      skip: (this.pageNum - 1) * this.pageSize,
      take: this.pageSize,
    };
  }
}
```

### Generic CRUD Service

```typescript
abstract class BaseCrudService<T, CreateDto, UpdateDto> {
  constructor(protected model: any) {}

  async findAll(options?: { page?: number; limit?: number }) {
    const page = options?.page || 1;
    const limit = options?.limit || 20;
    return this.model.findMany({ skip: (page - 1) * limit, take: limit });
  }

  async findById(id: string): Promise<T | null> {
    return this.model.findUnique({ where: { id } });
  }

  async create(data: CreateDto): Promise<T> {
    return this.model.create({ data });
  }

  async update(id: string, data: UpdateDto): Promise<T> {
    return this.model.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.model.delete({ where: { id } });
  }
}
```

---

## 28. Database Relationships Explained

### Types of Relationships

| Relationship | Example | PostgreSQL | MongoDB |
|-------------|---------|-----------|---------|
| **One-to-One** | User ↔ Profile | Foreign key + UNIQUE | Embed or reference |
| **One-to-Many** | User → Posts | Foreign key | Array of refs / embed |
| **Many-to-Many** | Posts ↔ Tags | Junction table | Array of refs |

### PostgreSQL Relationships (SQL)

```sql
-- One-to-One: User has one Profile
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  bio TEXT,
  user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE
);

-- One-to-Many: User has many Posts
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  author_id UUID REFERENCES users(id) ON DELETE CASCADE
);

-- Many-to-Many: Posts have many Tags (junction table)
CREATE TABLE post_tags (
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

-- Query with JOINs
SELECT u.name, p.title, array_agg(t.name) as tags
FROM users u
JOIN posts p ON u.id = p.author_id
LEFT JOIN post_tags pt ON p.id = pt.post_id
LEFT JOIN tags t ON pt.tag_id = t.id
GROUP BY u.name, p.title;
```

### MongoDB Relationships

```typescript
// Embedding (One-to-Few) — data stored inside document
const userSchema = new Schema({
  name: String,
  addresses: [{  // Embedded
    street: String,
    city: String,
    zip: String,
  }],
});

// Referencing (One-to-Many) — separate collections
const postSchema = new Schema({
  title: String,
  author: { type: Schema.Types.ObjectId, ref: "User" }, // Reference
});

// Many-to-Many — arrays of references
const postSchema = new Schema({
  title: String,
  tags: [{ type: Schema.Types.ObjectId, ref: "Tag" }],
});
const tagSchema = new Schema({
  name: String,
  posts: [{ type: Schema.Types.ObjectId, ref: "Post" }],
});
```

### When to Embed vs Reference (MongoDB)

| Embed when: | Reference when: |
|-------------|----------------|
| Data is read together | Data is accessed independently |
| One-to-few relationship | One-to-many or many-to-many |
| Data rarely changes | Data changes frequently |
| Document stays under 16MB | Large or growing datasets |

---

## 29. API Pagination, Filtering & Sorting

### Pagination Patterns

```typescript
// Offset-based pagination (simple, but slow for large datasets)
app.get("/api/users", async (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = Math.min(parseInt(req.query.limit as string) || 20, 100);
  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    prisma.user.findMany({ skip, take: limit, orderBy: { createdAt: "desc" } }),
    prisma.user.count(),
  ]);

  res.json({
    success: true,
    data: users,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNext: page * limit < total,
      hasPrev: page > 1,
    },
  });
});

// Cursor-based pagination (efficient for large datasets)
app.get("/api/posts", async (req, res) => {
  const limit = 20;
  const cursor = req.query.cursor as string | undefined;

  const posts = await prisma.post.findMany({
    take: limit + 1, // fetch one extra to check if more exist
    ...(cursor && { cursor: { id: cursor }, skip: 1 }),
    orderBy: { createdAt: "desc" },
  });

  const hasMore = posts.length > limit;
  if (hasMore) posts.pop(); // remove the extra

  res.json({
    data: posts,
    nextCursor: hasMore ? posts[posts.length - 1].id : null,
  });
});
```

### Filtering & Sorting

```typescript
app.get("/api/users", async (req, res) => {
  const { role, search, sort = "createdAt", order = "desc" } = req.query;

  const where: any = {};
  if (role) where.role = role;
  if (search) {
    where.OR = [
      { name: { contains: search as string, mode: "insensitive" } },
      { email: { contains: search as string, mode: "insensitive" } },
    ];
  }

  const users = await prisma.user.findMany({
    where,
    orderBy: { [sort as string]: order },
    take: 20,
  });

  res.json({ success: true, data: users });
});
```

---

## 30. Caching Strategies

### Caching Patterns

| Pattern | Description | Use Case |
|---------|-------------|----------|
| **Cache-Aside** | App checks cache first, fetches DB on miss | General purpose |
| **Write-Through** | Write to cache and DB simultaneously | Data consistency |
| **Write-Behind** | Write to cache, async write to DB | High write throughput |
| **Read-Through** | Cache fetches from DB on miss (transparent) | Simplified app logic |

### Cache-Aside Implementation

```typescript
class CacheService {
  constructor(private redis: Redis) {}

  async getOrSet<T>(key: string, fetcher: () => Promise<T>, ttlSeconds = 3600): Promise<T> {
    const cached = await this.redis.get(key);
    if (cached) return JSON.parse(cached);

    const data = await fetcher();
    await this.redis.set(key, JSON.stringify(data), "EX", ttlSeconds);
    return data;
  }

  async invalidate(pattern: string) {
    const keys = await this.redis.keys(pattern);
    if (keys.length > 0) await this.redis.del(...keys);
  }
}

// Usage
const users = await cacheService.getOrSet(
  "users:list:page:1",
  () => prisma.user.findMany({ take: 20 }),
  300 // 5 minutes
);

// Invalidate on write
await prisma.user.create({ data: newUser });
await cacheService.invalidate("users:*");
```

---

## 31. Message Queues & Background Jobs

### Why Queues?

- Offload heavy tasks (email, PDF generation, image processing)
- Decouple microservices
- Handle traffic spikes (buffer requests)
- Retry failed operations

### BullMQ (Redis-based Queue)

```bash
npm install bullmq ioredis
```

```typescript
import { Queue, Worker } from "bullmq";
import Redis from "ioredis";

const connection = new Redis(process.env.REDIS_URL!);

// Create queue
const emailQueue = new Queue("emails", { connection });

// Add job
await emailQueue.add("welcome-email", {
  to: "user@example.com",
  subject: "Welcome!",
  template: "welcome",
});

// Add delayed job
await emailQueue.add("reminder", { userId: "123" }, {
  delay: 24 * 60 * 60 * 1000, // 24 hours
});

// Add recurring job
await emailQueue.add("daily-report", {}, {
  repeat: { cron: "0 9 * * *" }, // Every day at 9 AM
});

// Process jobs (Worker)
const worker = new Worker("emails", async (job) => {
  switch (job.name) {
    case "welcome-email":
      await sendEmail(job.data.to, job.data.subject, job.data.template);
      break;
    case "reminder":
      await sendReminder(job.data.userId);
      break;
  }
}, {
  connection,
  concurrency: 5, // Process 5 jobs in parallel
});

worker.on("completed", (job) => console.log(`Job ${job.id} completed`));
worker.on("failed", (job, err) => console.error(`Job ${job?.id} failed:`, err));
```

---

## 32. Monitoring & Health Checks

### Health Check Endpoint

```typescript
app.get("/health", async (req, res) => {
  const checks: Record<string, string> = {};

  // Check PostgreSQL
  try {
    await prisma.$queryRaw`SELECT 1`;
    checks.postgres = "healthy";
  } catch {
    checks.postgres = "unhealthy";
  }

  // Check MongoDB
  try {
    await mongoose.connection.db.admin().ping();
    checks.mongodb = "healthy";
  } catch {
    checks.mongodb = "unhealthy";
  }

  // Check Redis
  try {
    await redis.ping();
    checks.redis = "healthy";
  } catch {
    checks.redis = "unhealthy";
  }

  const isHealthy = Object.values(checks).every((v) => v === "healthy");
  res.status(isHealthy ? 200 : 503).json({
    status: isHealthy ? "healthy" : "degraded",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    checks,
  });
});
```

---

## 33. Complete API Example — Putting It All Together

```typescript
// src/index.ts
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { PrismaClient } from "@prisma/client";
import Redis from "ioredis";
import { createServer } from "http";
import { Server } from "socket.io";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";

// Initialize
const app = express();
const httpServer = createServer(app);
const prisma = new PrismaClient();
const redis = new Redis(process.env.REDIS_URL!);
const io = new Server(httpServer, { cors: { origin: "*" } });

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (req, res) => res.json({ status: "ok" }));

// REST routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", authenticate, userRoutes);
app.use("/api/v1/orders", authenticate, orderRoutes);

// GraphQL
const apolloServer = new ApolloServer({ typeDefs, resolvers });
await apolloServer.start();
app.use("/graphql", expressMiddleware(apolloServer, {
  context: async ({ req }) => ({ user: req.user, prisma, redis }),
}));

// WebSocket
io.use(socketAuthMiddleware); // verify JWT on connection
io.on("connection", (socket) => {
  socket.on("joinRoom", (room) => socket.join(room));
  socket.on("message", (data) => {
    io.to(data.room).emit("message", data);
  });
});

// Error handler
app.use(errorHandler);

// Start
const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`REST API: http://localhost:${PORT}/api/v1`);
  console.log(`GraphQL:  http://localhost:${PORT}/graphql`);
  console.log(`WebSocket: ws://localhost:${PORT}`);
});

// Graceful shutdown
process.on("SIGTERM", async () => {
  console.log("SIGTERM received. Shutting down...");
  await prisma.$disconnect();
  redis.disconnect();
  httpServer.close();
  process.exit(0);
});
```

---

## Tech Stack Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Language | TypeScript | Type-safe development |
| Runtime | Node.js | Server-side JavaScript execution |
| REST Framework | Express.js | HTTP routing and middleware |
| GraphQL | Apollo Server | Flexible data queries |
| Real-time | Socket.IO | WebSocket communication |
| SQL Database | PostgreSQL | Relational data, transactions |
| NoSQL Database | MongoDB | Document storage, flexible schema |
| Cache/Queue | Redis | Caching, pub/sub, rate limiting |
| ORM | Prisma / Mongoose | Database abstraction |
| Validation | Zod | Runtime type validation |
| Auth | JWT + bcrypt | Secure authentication |
| Testing | Jest + Supertest | Unit and integration tests |
| Logging | Pino | Structured JSON logs |
| Queue | BullMQ | Background jobs |
| Containers | Docker | Database and app containerization |
| CI/CD | GitHub Actions | Automated testing and deployment |
| Process Manager | PM2 | Production process management |

---

## All npm Install Commands (Copy-Paste Ready)

```bash
# === CORE ===
npm init -y
npm install --save-dev typescript @types/node ts-node tsx nodemon
npx tsc --init

# === REST API ===
npm install express cors helmet morgan dotenv compression cookie-parser
npm install --save-dev @types/express @types/cors @types/morgan @types/compression @types/cookie-parser

# === GraphQL ===
npm install @apollo/server graphql
npm install --save-dev @graphql-codegen/cli

# === WebSocket ===
npm install socket.io
npm install --save-dev @types/socket.io

# === PostgreSQL ===
npm install pg
npm install --save-dev @types/pg
npm install --save-dev prisma
npm install @prisma/client

# === MongoDB ===
npm install mongoose
npm install --save-dev @types/mongoose

# === Redis ===
npm install ioredis
npm install --save-dev @types/ioredis
npm install bullmq

# === Auth & Security ===
npm install jsonwebtoken bcrypt express-rate-limit
npm install --save-dev @types/jsonwebtoken @types/bcrypt

# === Validation ===
npm install zod

# === Logging ===
npm install pino pino-pretty

# === Testing ===
npm install --save-dev jest @types/jest ts-jest supertest @types/supertest

# === Utilities ===
npm install uuid dayjs
npm install --save-dev @types/uuid

# === Linting & Formatting ===
npm install --save-dev eslint prettier @typescript-eslint/parser @typescript-eslint/eslint-plugin
```

---

## Repository

- **GitHub:** https://github.com/Shaik-NagurSharif/City-no-back-gate-prc
- **Issues:** https://github.com/Shaik-NagurSharif/City-no-back-gate-prc/issues

## License

Licensed under the Apache License 2.0 — see the [LICENSE](LICENSE) file for details.

## Author

**Shaik-NagurSharif**
