# --- Base image ---
FROM node:20-slim

# --- Metadata ---
LABEL maintainer="Nathan Fernandez <nathanfernandezpuente@gmail.com>" \
      org.opencontainers.image.source="https://github.com/ton-depot/maets-backend" \
      org.opencontainers.image.vendor="Nathan Fernandez"

# --- Créer un utilisateur applicatif ---
RUN useradd -m Nathan

# --- Définir le répertoire de travail ---
WORKDIR /usr/src/app

# --- Copier uniquement package.json + package-lock.json pour accélérer npm install ---
COPY package*.json ./

# --- Installer les dépendances, nettoyer le cache npm et ajuster les permissions ---
RUN npm install --production && \
    npm cache clean --force && \
    chown -R meow:meow /usr/src/app

# --- Copier le reste de l'application ---
COPY . .

# --- Passer à l'utilisateur non-root ---
USER Nathan

# --- Exposer le port de l'application ---
EXPOSE 5000

# --- Commande de démarrage ---
CMD ["npm", "run", "dev"]
