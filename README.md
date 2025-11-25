# Club Manager - Gestion de Club Sportif

## Description

Club Manager est une application de bureau complète développée en Java et JavaFX pour gérer efficacement les opérations d'un club sportif. Elle permet de gérer les adhérents, les activités, les entraîneurs et les cotisations avec persistance JSON.

## Fonctionnalités Principales

### 1. Dashboard
- Statistiques en temps réel : nombre d'adhérents, activités, cotisations payées/non payées
- Graphiques dynamiques : diagramme circulaire (cotisations) et histogramme (occupation des activités)
- Vue d'ensemble complète de l'état du club

### 2. Gestion des Adhérents
- Ajouter, modifier, supprimer des adhérents
- Recherche et filtrage par nom, prénom ou email
- Inscription aux activités avec gestion des places disponibles
- Historique des activités de chaque adhérent

### 3. Gestion des Activités
- CRUD complet pour les activités
- Gestion de la capacité avec suivi des inscrits
- Assignation d'entraîneurs spécialisés
- Affichage du taux de remplissage
- Description et gestion des places disponibles

### 4. Gestion des Entraîneurs
- CRUD complet pour les entraîneurs
- Gestion des spécialités
- Affectation et retrait des activités
- Suivi des activités encadrées

### 5. Gestion des Cotisations
- Création et suivi des cotisations annuelles
- Marquage des paiements avec date
- Filtrage par statut (payée/non payée)
- Statistiques de collecte

## Architecture du Projet

\`\`\`
src/
 ├── model/
 │   ├── Adherent.java
 │   ├── Activite.java
 │   ├── Entraineur.java
 │   └── Cotisation.java
 │
 ├── service/
 │   ├── AdherentService.java
 │   ├── ActiviteService.java
 │   ├── EntraineurService.java
 │   └── CotisationService.java
 │
 ├── repository/
 │   ├── Repository.java (interface)
 │   ├── AdherentRepository.java
 │   ├── ActiviteRepository.java
 │   ├── EntraineurRepository.java
 │   ├── CotisationRepository.java
 │   └── DataInitializer.java
 │
 ├── controller/
 │   ├── MainController.java
 │   ├── DashboardController.java
 │   ├── AdherentsController.java
 │   ├── ActivitesController.java
 │   ├── EntreineursController.java
 │   └── CotisationsController.java
 │
 ├── view/
 │   ├── main.fxml
 │   ├── dashboard.fxml
 │   ├── adherents.fxml
 │   ├── activites.fxml
 │   ├── entraineurs.fxml
 │   └── cotisations.fxml
 │
 ├── styles/
 │   └── app.css
 │
 ├── util/
 │   └── JsonUtil.java
 │
 ├── Main.java
 │
 └── data/
     ├── adherents.json
     ├── activites.json
     ├── entraineurs.json
     └── cotisations.json
\`\`\`

## Principes et Patterns Utilisés

### 1. Architecture MVC (Model-View-Controller)
- **Model** : Classes dans le package `model/`
- **View** : Fichiers FXML dans le package `view/`
- **Controller** : Classes dans le package `controller/`

### 2. Pattern Repository
- Abstraction de la persistance des données
- Interface générique `Repository<T>` pour le CRUD
- Implémentations spécifiques pour chaque entité

### 3. Pattern Service
- Logique métier centralisée
- Validation des données
- Gestion des erreurs et exceptions
- Opérations complexes entre entités

### 4. POO - Programmation Orientée Objet
- Encapsulation complète avec getters/setters
- Constructeurs multiples
- Méthodes métier significatives
- Relations correctement implémentées

### 5. SOLID Principles
- **Single Responsibility** : Chaque classe a une responsabilité unique
- **Open/Closed** : Interface Repository extensible
- **Liskov Substitution** : Implémentations interchangeables
- **Interface Segregation** : Interface Repository générique
- **Dependency Inversion** : Services utilisant les repositories

## Dépendances

### Bibliothèques Requises
- **JavaFX** : Pour l'interface graphique
- **Gson** : Pour la sérialisation/désérialisation JSON
- **Java 11+** : Runtime Java

### Installation des Dépendances

\`\`\`bash
# Sur Maven
# Ajouter au pom.xml:
<dependency>
    <groupId>org.openjfx</groupId>
    <artifactId>javafx-controls</artifactId>
    <version>21.0.0</version>
</dependency>
<dependency>
    <groupId>org.openjfx</groupId>
    <artifactId>javafx-fxml</artifactId>
    <version>21.0.0</version>
</dependency>
<dependency>
    <groupId>com.google.code.gson</groupId>
    <artifactId>gson</artifactId>
    <version>2.10.1</version>
</dependency>

# Sur Gradle
javafx {
    version = "21.0.0"
    modules = [ 'javafx.controls', 'javafx.fxml' ]
}
dependencies {
    implementation 'com.google.code.gson:gson:2.10.1'
}
\`\`\`

## Instructions de Compilation et Exécution

### Compilation
\`\`\`bash
# Avec javac
javac -d bin --module-path /path/to/javafx-sdk/lib --add-modules javafx.controls,javafx.fxml src/**/*.java

# Avec Maven
mvn clean compile

# Avec Gradle
gradle build
\`\`\`

### Exécution
\`\`\`bash
# Avec java
java --module-path /path/to/javafx-sdk/lib --add-modules javafx.controls,javafx.fxml -cp bin Main

# Avec Maven
mvn clean javafx:run

# Avec Gradle
gradle run
\`\`\`

## Utilisation de l'Application

### 1. Démarrage
- Lancez l'application
- Les données initiales sont automatiquement créées au premier démarrage
- Une interface avec 5 onglets s'affiche : Dashboard, Adhérents, Activités, Entraîneurs, Cotisations

### 2. Gestion des Adhérents
- **Ajouter** : Entrez nom, prénom, email et cliquez "Ajouter"
- **Modifier** : Sélectionnez un adhérent, modifiez les informations, cliquez "Modifier"
- **Supprimer** : Sélectionnez un adhérent et cliquez "Supprimer"
- **Rechercher** : Tapez dans le champ de recherche pour filtrer

### 3. Gestion des Activités
- **Ajouter** : Remplissez nom, capacité, description et assignez un entraîneur
- **Modifier** : Sélectionnez une activité et mettez à jour les détails
- **Supprimer** : Supprimez une activité (les adhérents seront automatiquement désinscrits)

### 4. Gestion des Entraîneurs
- **Ajouter** : Entrez nom et spécialité
- **Modifier/Supprimer** : Même processus que les adhérents

### 5. Gestion des Cotisations
- **Ajouter** : Sélectionnez un adhérent et spécifiez le montant
- **Payer** : Sélectionnez une cotisation et cliquez "Marquer comme Payée"
- **Supprimer** : Supprimez une cotisation si nécessaire

## Structure des Données JSON

### Exemple : adherents.json
\`\`\`json
[
  {
    "id": "uuid-1",
    "nom": "Lefebvre",
    "prenom": "Michel",
    "email": "michel.lefebvre@mail.com",
    "activiteIds": ["uuid-activity-1"],
    "cotisation": {
      "id": "uuid-cot-1",
      "montant": 150.0,
      "statut": "PAYEE",
      "datePaiement": "2024-01-15"
    }
  }
]
\`\`\`

## Validation des Données

L'application implique une validation stricte pour garantir l'intégrité des données :

- **Adhérents** : Nom et email obligatoires
- **Activités** : Nom et capacité (positive) obligatoires
- **Entraîneurs** : Nom et spécialité obligatoires
- **Cotisations** : Montant positif et adhérent valide

## Gestion des Erreurs

Tous les formulaires incluent la gestion complète des erreurs avec affichage de messages clairs à l'utilisateur via des fenêtres d'alerte.

## Données Initiales de Test

L'application se configure automatiquement avec des données d'essai :

- **5 Adhérents** : Michel Lefebvre, Sophie Rousseau, Luc Moreau, Claire Fontaine, Thomas Laurent
- **4 Activités** : Football Senior, Natation Loisir, Tennis Compétition, Yoga
- **3 Entraîneurs** : Jean Dupont (Football), Marie Martin (Natation), Pierre Bernard (Tennis)
- **5 Cotisations** : Avec différents statuts de paiement

## Performance et Scalabilité

- Persistance JSON pour faciliter le test et la portabilité
- Structures de données optimisées avec ArrayList
- Recherche et filtrage en temps O(n)
- Possibilité de migration vers une base de données SQL future

## Possibilités d'Amélioration

1. **Base de données SQL** : Migration de JSON vers PostgreSQL/MySQL
2. **Authentification** : Système de login et rôles (Admin, Entraîneur, Membre)
3. **Export/Import** : Génération de rapports PDF et Excel
4. **Notifications** : Alertes pour cotisations impayées
5. **Interface Web** : Version web avec Spring Boot/React

## Licence

Ce projet est fourni à titre d'exemple éducatif.

## Support et Questions

Pour toute question sur le code ou l'architecture, consultez les commentaires Javadoc intégrés à chaque classe.
