-- Ajoute les colonnes pour les informations détaillées de l'agence
ALTER TABLE organizations ADD COLUMN agency_info TEXT; -- JSON avec toutes les infos de l'agence

