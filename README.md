# CodeShelf Academy

Հայկական full-stack ծրագրավորման գրադարան՝ React frontend-ով, Express API-ով,
MongoDB տվյալների բազայով և պաշտպանված admin panel-ով։

## Հնարավորություններ

- Գրքերի, դասախոսների և ծրագրավորման լեզուների responsive public էջեր
- Միասնական որոնում և browser-ում պահպանվող ընտրյալ գրքեր
- Գրքերի գնահատականներ ու մեկնաբանություններ
- JWT-ով պաշտպանված admin login
- Գրքերի, դասախոսների, լեզուների և ռեսուրսների ամբողջական CRUD
- Մեկնաբանությունների կառավարում և local image upload
- Request validation, rate limiting, security headers և centralized errors
- Automated API, component, lint և production build ստուգումներ

## Արագ demo՝ առանց տեղադրված MongoDB-ի

```bash
npm run dev:demo
```

Բացեք `http://localhost:5173`։ Demo admin տվյալներն են՝
`admin@codeshelf.am` / `Admin123!`։ Demo բազան ժամանակավոր է և restart-ից հետո
վերաստեղծվում է։

## Սովորական local աշխատանք

1. Պատճենեք `server/.env.example`-ը որպես `server/.env` և փոխեք գաղտնի
   արժեքները։
2. Գործարկեք MongoDB-ն տեղական կամ Docker-ով.

   ```bash
   docker compose up -d
   ```

3. Լցրեք օրինակային տվյալները և գործարկեք նախագիծը.

   ```bash
   npm run seed --prefix server
   npm run dev
   ```

Frontend-ը հասանելի կլինի `http://localhost:5173`, API-ն՝
`http://localhost:5000/api`։

## Հիմնական հրամաններ

```bash
npm run dev        # իրական MongoDB-ով frontend + backend
npm run dev:demo   # memory MongoDB-ով ամբողջական demo
npm run build      # production frontend build
npm run lint       # client + server lint
npm test           # client + server test suites
npm run audit:all  # dependency security audit
```

## Կառուցվածք

```text
academy-library/
├── client/   React + Vite
├── server/   Node.js + Express + Mongoose
├── compose.yaml
└── package.json
```

Production-ում պարտադիր օգտագործեք առնվազն 32 նիշանոց պատահական
`JWT_SECRET`, ուժեղ `ADMIN_PASSWORD`, վստահելի MongoDB connection string և
ճիշտ `CLIENT_URL`։
