FROM node:20

WORKDIR /usr/src/app

# copier les fichiers package.json DEPUIS API
COPY API/package*.json ./

RUN npm install

# copier le reste de l'app
COPY API .

EXPOSE 5000

CMD ["npm", "run", "dev"]
