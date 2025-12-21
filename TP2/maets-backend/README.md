
🎮 Backend – Librairie de jeux vidéo connectée

Ce POC (Proof of Concept) fournit une API complète pour gérer une librairie de jeux vidéo avec authentification et administration.

L’API permet de :

✅ Authentifier les utilisateurs (JWT)

🎮 Gérer une librairie de jeux (PostgreSQL)

⚙️ Gérer les configurations des jeux (MongoDB via Mongoose)

👑 Gérer les jeux et librairies via un administrateur

🧾 Documenter et tester l’API (Swagger / Bruno)

🧱 Stack technique
Technologie	Utilisation
Node.js / Express.js	API REST
PostgreSQL	Stockage principal (users, jeux, librairies)
MongoDB (Mongoose)	Configurations de jeux
JWT / bcrypt	Authentification et gestion des rôles
Docker Compose	Environnement de développement
Swagger UI	Documentation interactive


Configurer .env :

PORT=5000

# PostgreSQL
PG_HOST=localhost
PG_USER=myuser
PG_PASSWORD=mypassword
PG_DB=mydb
PG_PORT=5432

# MongoDB
MONGO_URI=mongodb://localhost:27017/maets

# --- JWT (authentification) ---
JWT_SECRET=change_me

🐳 Lancer l’environnement Docker

Démarrer les bases de données :

docker compose up -d



Vérifier le statut :

docker compose ps


lancer serveur : npm run dev


Swagger docs disponibles sur → http://localhost:5000/api/docs


🧪 Tests avec Postman

1️⃣ Ouvrir Postman
2️⃣ Créer une collection "Maets API"
3️⃣ Ajouter les requêtes principales :

Authentification (/auth/register, /auth/login)

Gestion des jeux (/games, /games/:id)

Librairie utilisateur (/library)

Configurations des jeux (/library/:gameId/config)

🔒 Dans Postman : onglet Authorization → Type = Bearer Token → coller le JWT.


📌 Compétences – À voir dans le code
Compétence	Critères	Commentaire
C7 – Configuration de l’environnement	Cr7.1, Cr7.2, Cr7.3	À voir dans le code
C8 – Élaborer et implémenter des solutions back-end	Cr8.1, Cr8.2, Cr8.3	À voir dans le code
C9 – Optimiser et sécuriser les serveurs web	Cr9.1, Cr9.2	À voir dans le code
C10 – Élaborer et administrer des bases relationnelles	Cr10.1, Cr10.2, Cr10.3	À voir dans le code
C11 – Concevoir et gérer l’administration des bases NoSQL	Cr11.1, Cr11.2	À voir dans le code
C12 – Arbitrer et décider du choix entre les bases	Cr12.1	À voir dans le code
C13 – Stratégies de sauvegarde et récupération	Cr13.1, Cr13.2	J’ai rencontré des difficultés pour le script de sauvegarde de la BDD, aucune solution trouvée.
C14 – Concevoir des API	Cr14.1, Cr14.2	À voir dans le code
C15 – Sécuriser les API	Cr15.1, Cr15.2	À voir dans le code
C16 – Réaliser différents tests sur les API	Cr16.1, Cr16.2	À voir dans le code
C17 – Documenter les API	Cr17.1, Cr17.2	À voir dans le code