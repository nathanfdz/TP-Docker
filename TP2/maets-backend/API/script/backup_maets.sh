#!/bin/bash

# CONFIGURATION
POSTGRES_CONTAINER="maets_postgres"
MONGO_CONTAINER="maets_mongo"
POSTGRES_USER="maets"
POSTGRES_DB="maets_dev"
MONGO_DB="maets"
BACKUP_DIR="backups"
RETENTION_DAYS=30  # Supprimer les backups de plus de 30 jours

#DATE ET DOSSIER DE SAUVEGARDE 
DATE=$(date +"%Y-%m-%d_%H-%M-%S")
BACKUP_PATH="${BACKUP_DIR}/${DATE}"
mkdir -p "$BACKUP_PATH"

#  SAUVEGARDE POSTGRESQL
echo "Sauvegarde PostgreSQL..."
docker exec -i $POSTGRES_CONTAINER pg_dump -U $POSTGRES_USER $POSTGRES_DB | gzip > "${BACKUP_PATH}/pg_${DATE}.sql.gz"
if [ $? -eq 0 ]; then
    echo " PostgreSQL sauvegardé avec succès"
else
    echo "Erreur lors de la sauvegarde PostgreSQL"
fi

#SAUVEGARDE MONGODB 
echo " Sauvegarde MongoDB..."
docker exec $MONGO_CONTAINER mongodump --db=$MONGO_DB --archive="${BACKUP_PATH}/mongo_${DATE}.gz" --gzip
if [ $? -eq 0 ]; then
    echo " MongoDB sauvegardé avec succès"
else
    echo "Erreur lors de la sauvegarde MongoDB"
fi

#  NETTOYAGE DES ANCIENS BACKUPS 
echo "🗑 Suppression des backups de plus de $RETENTION_DAYS jours..."
find $BACKUP_DIR -maxdepth 1 -type d -mtime +$RETENTION_DAYS -exec rm -rf {} \;

# FIN 
echo "Backup MAETS terminé à ${DATE}"
echo "Fichiers créés dans : ${BACKUP_PATH}"