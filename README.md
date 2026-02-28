# 🏥 MyHeart — Système de Gestion de Santé (Microservices)

## Architecture Globale

```
┌─────────────────────────────────────────────────────────┐
│                      FRONTEND (React.js)                │
│                     Port 3001                           │
└────────────────────────────┬────────────────────────────┘
                             │ HTTP REST
         ┌───────────────────┼───────────────────┐
         │                   │                   │
┌────────▼────────┐ ┌────────▼────────┐ ┌────────▼──────────────┐
│  auth-service   │ │ patient-service │ │  medecin-service      │
│ Spring Boot+JWT │ │  Spring Boot    │ │ Spring Boot (Hexag.)  │
│  Port 8081      │ │  Port 8082      │ │  Port 8083            │
│  PostgreSQL     │ │  MySQL          │ │  PostgreSQL           │
└─────────────────┘ └─────────────────┘ └───────────────────────┘
┌─────────────────┐ ┌─────────────────┐ ┌───────────────────────┐
│  dossier-       │ │   rdv-service   │ │  facturation-service  │
│  medical-svc    │ │  Node/Express   │ │  Spring Boot          │
│  Spring Boot    │ │  Port 3000      │ │  Port 8085            │
│  Port 8084      │ │  MySQL          │ │  MySQL                │
│  PostgreSQL     │ └────────┬────────┘ └───────────────────────┘
└─────────────────┘          │ REST                              
┌─────────────────┐ ┌────────▼────────┐
│  labo-service   │ │pharmacie-service│
│  FastAPI/Python │ │ Spring Boot     │
│  Port 8000      │ │ (Hexagonale)    │
│  MongoDB        │ │  Port 8086      │
└─────────────────┘ │  PostgreSQL     │
                    └─────────────────┘
```

## Services & Ports

| Service              | Technologie          | Port | Base de Données  |
|----------------------|----------------------|------|------------------|
| auth-service         | Spring Boot + JWT    | 8081 | PostgreSQL:5432  |
| patient-service      | Spring Boot          | 8082 | MySQL:3306       |
| medecin-service      | Spring Boot (Hexa.)  | 8083 | PostgreSQL:5433  |
| dossier-medical      | Spring Boot          | 8084 | PostgreSQL:5434  |
| rdv-service          | Node.js / Express    | 3000 | MySQL:3307       |
| facturation-service  | Spring Boot          | 8085 | MySQL:3308       |
| labo-service         | FastAPI (Python)     | 8000 | MongoDB:27017    |
| pharmacie-service    | Spring Boot (Hexa.)  | 8086 | PostgreSQL:5435  |
| frontend             | React.js             | 3001 | -                |

## Démarrage Rapide

### Prérequis
- Docker & Docker Compose installés
- Java 17+ (pour développement local)
- Node.js 18+ (pour développement local)
- Python 3.11+ (pour développement local)

### Démarrage avec Docker

```bash
# Cloner le projet
git clone https://github.com/votre-org/myheart-app.git
cd myheart-app

# Copier le fichier d'environnement
cp .env.example .env

# Démarrer tous les services
docker-compose up --build -d

# Vérifier les logs
docker-compose logs -f

# Accéder à l'application
open http://localhost:3001
```

### Arrêt des Services

```bash
docker-compose down          # Arrêter sans supprimer les volumes
docker-compose down -v       # Arrêter ET supprimer les volumes/données
```

## APIs Principales

### Auth Service (Port 8081)
```
POST /api/auth/register     → Inscription (Patient, Médecin, Admin...)
POST /api/auth/login        → Connexion → JWT Token
POST /api/auth/validate     → Valider un token JWT
POST /api/auth/refresh      → Renouveler le token
```

### Patient Service (Port 8082)
```
POST   /api/patients              → Créer un patient
GET    /api/patients              → Lister les patients
GET    /api/patients/{id}         → Détails d'un patient
PUT    /api/patients/{id}         → Mettre à jour un patient
GET    /api/patients/user/{uid}   → Patient par userId Auth
```

### Médecin Service (Port 8083)
```
POST   /api/medecins                         → Créer un médecin
GET    /api/medecins                         → Lister (filtrable par spécialité)
GET    /api/medecins/{id}                    → Détails médecin
PUT    /api/medecins/{id}                    → Mettre à jour
GET    /api/medecins/{id}/disponibilites     → Disponibilités
```

### Dossier Médical (Port 8084)
```
GET    /api/dossiers/patient/{patientId}     → Dossier du patient
POST   /api/dossiers                         → Créer un dossier
PUT    /api/dossiers/{id}                    → Mettre à jour
POST   /api/dossiers/{id}/consultations      → Ajouter une consultation
```

### RDV Service (Port 3000)
```
POST   /api/rdv              → Créer un RDV
GET    /api/rdv              → Lister les RDV
GET    /api/rdv/{id}         → Détails d'un RDV
PUT    /api/rdv/{id}/status  → Modifier le statut
DELETE /api/rdv/{id}         → Annuler un RDV
```

### Facturation Service (Port 8085)
```
POST   /api/factures               → Créer une facture
GET    /api/factures/{id}          → Détails facture
GET    /api/factures/rdv/{rdvId}   → Facture par RDV
PUT    /api/factures/{id}/payer    → Enregistrer un paiement
```

### Labo Service (Port 8000)
```
POST   /api/labo/rapports         → Créer un rapport
GET    /api/labo/rapports/{id}    → Détails rapport
GET    /api/labo/patient/{pid}    → Rapports d'un patient
PUT    /api/labo/rapports/{id}    → Mettre à jour
```

### Pharmacie Service (Port 8086)
```
POST   /api/ordonnances              → Créer une ordonnance
GET    /api/ordonnances/{id}         → Détails ordonnance
GET    /api/ordonnances/patient/{id} → Ordonnances d'un patient
PUT    /api/ordonnances/{id}/valider → Valider par le pharmacien
```

## Sécurité

- Tous les endpoints (sauf `/api/auth/**` et `/health`) nécessitent un JWT Bearer Token
- Les tokens sont générés par l'`auth-service` et validés via appel REST
- Les réseaux Docker sont segmentés : `myheart-network` (services) et `db-network` (BDD, interne)
- Mots de passe stockés avec BCrypt

## Architecture Hexagonale (Médecin & Pharmacie)

```
domain/
  ├── model/          ← Entités métier pures
  ├── port/
  │   ├── in/         ← Use Cases (interfaces)
  │   └── out/        ← Repositories (interfaces)
  └── service/        ← Logique métier

adapter/
  ├── in/web/         ← Controllers REST
  └── out/persistence/ ← Implémentations JPA
```

## Variables d'Environnement

Voir `.env.example` pour la liste complète des variables.

## Développement Local (sans Docker)

```bash
# Auth Service
cd services/auth-service
./mvnw spring-boot:run

# RDV Service
cd services/rdv-service
npm install && npm run dev

# Labo Service
cd services/labo-service
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# Frontend
cd frontend
npm install && npm start
```
