FROM node:18-alpine

WORKDIR /app

RUN npm install -g http-server

COPY index.html .

EXPOSE 8081

CMD ["http-server", "-p", "8081", "-c-1"]
