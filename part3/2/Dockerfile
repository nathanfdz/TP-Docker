# Partir de l'image officielle Node
FROM node

# Préparer les dossiers pour l'app
RUN mkdir /app && mkdir /app/src
    
# Définir le dossier de travail
WORKDIR /app

# Copier le package.json
COPY ./package.json .

# Installer les dépendances
RUN npm install

# Copier le reste du code
COPY ./src ./src

# Commande à lancer pour démarrer l'app
CMD ["npm", "run", "dev"]
