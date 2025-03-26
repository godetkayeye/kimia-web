# Utiliser l'image de base Node.js
FROM node:18-alpine AS node_upstream

# Répertoire de travail dans le conteneur
WORKDIR /app

# Copier le package.json et pnpm-lock.yaml pour installer les dépendances
COPY . .

# Installer pnpm
RUN npm install -g pnpm

# Installer les dépendances du projet
RUN pnpm install --frozen-lockfile

# Copie tout le code de l'application dans le conteneur
COPY . .

# Définir un environnement de développement
FROM node_upstream AS app_web_dev
ENV NODE_ENV=development

# Exposer le port 3000
EXPOSE 3000

# Commande pour démarrer l'application Next.js en mode développement
CMD ["pnpm", "dev"]

# Définir l'image de production si nécessaire
FROM node_upstream AS app_web_prod
ENV NODE_ENV=production

# Construire l'application Next.js
RUN pnpm build

# Exposer le port de production (3000)
EXPOSE 3000

# Commande pour démarrer l'application en production
CMD ["pnpm", "start"]
