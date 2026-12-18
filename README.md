# my-app

Site personnel de Noah Bertholet (cours LW3L, ECAM) : CV, blog, portfolio et comptes utilisateurs.
Next.js, Tailwind, PostgreSQL avec Drizzle, Docker.

## Lancer en local

1. Copier `.env.example` en `.env` et remplir les valeurs (dont `SECRET`).
2. Démarrer la base : `docker compose up -d db adminer`
3. Créer les tables : `npx drizzle-kit push`
4. Lancer le site : `npm install` puis `npm run dev` → http://localhost:3000

Adminer (contenu de la base) : http://localhost:8080, système PostgreSQL, serveur `db`, identifiants du `.env`.

Première utilisation : créer un compte sur `/register`, puis aller sur `/cv/edit` et cliquer sur « Importer mon CV de départ ».

## Fonctionnalités

| Page                  | Contenu                                                                              |
| --------------------- | ------------------------------------------------------------------------------------ |
| `/cv`                 | CV lu depuis la base ; `/cv/edit` pour le modifier (connecté)                        |
| `/blog`               | Liste des articles ; création, modification et suppression (connecté)                |
| `/portfolio`          | Projets ; ajout et suppression (connecté)                                            |
| `/register`, `/login` | Inscription et connexion (mots de passe hashés avec bcrypt, cookie de session signé) |

## Déploiement (VM)

```bash
git clone https://github.com/NoahBertholet/my-app.git
cd my-app
cp .env.example .env   # puis modifier les valeurs
sh deploy.sh           # git pull + docker compose up --build -d
```

Apache sert de reverse proxy du port 80 vers 3000 (voir le cours _Server-Side Rendering_).
