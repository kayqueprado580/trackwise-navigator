# Trackwise Navigator

API backend de um sistema de **gestão/rastreio logístico** (frota, motoristas, veículos e mapas/localização).

## Stack

| Camada | Tecnologia |
|--------|------------|
| Runtime | Node.js · **TypeScript** |
| Framework | **NestJS 10** |
| ORM | **Prisma 5** |
| Banco | **SQLite** (`prisma/dev.db` em dev) |
| Auth | **JWT** (`@nestjs/jwt`) + **bcrypt** |
| Validação | `class-validator` / `class-transformer` |
| Config | `@nestjs/config` |
| Testes | Jest · Supertest (e2e scaffold) |

## Domínio (Prisma)

Modelos já no schema:

- **Client** — tenant/cliente
- **User** — usuários ligados a um client (`typeUser`)
- **UserAccess** — permissões/acessos
- **Fleet** — frotas (documento único)
- **Driver** — motoristas (CNH, CPF, categoria, situação)
- **Vehicle** — veículos (placa, modelo, km, marca, status…)
- **Map** — endereço + lat/long ligado a veículo, motorista e client

## O que está implementado no Nest (código)

- `AuthModule` — autenticação JWT
- `UsersModule` — CRUD/gestão de usuários
- `userAccess` — módulo de acessos
- Utils de DB / change-detector

Ainda **não** há controllers/modules Nest para Fleet / Driver / Vehicle / Map (existem no schema, prontos para evolução).

## Estrutura

```
trackwise-navigator/
└── backend/
    ├── prisma/          # schema, migrations, seed
    ├── src/
    │   ├── auth/
    │   ├── users/
    │   ├── userAccess/
    │   └── ...
    └── package.json
```

## Como rodar

```bash
cd backend
npm install
# configurar DATABASE_URL no .env (não commitar segredos)
npx prisma migrate dev
npx prisma db seed   # se usar seed
npm run start:dev
```

## Status

Protótipo / base de API logística (set/2023). Bom como demonstração de **Nest + Prisma + JWT + modelagem de frota**.

## Autor

Kayque Prado — https://github.com/kayqueprado580
