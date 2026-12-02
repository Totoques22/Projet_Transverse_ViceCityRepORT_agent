import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-liste-signalement',
  imports: [RouterOutlet,FormsModule],
  templateUrl: './liste-signalement.html',
  styleUrl: './liste-signalement.css',
})
export class ListeSignalement {

  // Adresse de l'API
  API_URL = "http://localhost:3000/api";

  // Tableau qui contiendra tous les signalements
  Signalements: any[] = [];

  // Tableau qui contiendra les signalements affichés
  SignalementsAffiche: any[] = [];

  // Texte de recherche
  recherche: string = "";

  // Récupération de HttpClient, nécesaire pour communiquer avec l'API
  constructor(private http: HttpClient) {}

  // Fonction pour charger les signalements
  chargerSignalements() {

    // API
    this.http.get<any>(this.API_URL + "/signalements").subscribe({

      // Suite si pas d'ereur
      next: (resultat) => {

        console.log("Réponse complète de l'API :", resultat);

        // Récupération du tableau de signalements
        this.Signalements = resultat.donnees;

        // Affichage de tous les signalements sans restriction pour le moment
        this.SignalementsAffiche = this.Signalements;

        console.log("Signalements récupérés :", this.SignalementsAffiche);
      },

      // Si une erreur se produit
      error: (erreur) => {
        console.error("Erreur lors du chargement :", erreur);
      }

    });
  }

  // Fonction de recherche
  rechercherSignalement() {

    const recherche = this.recherche.toLowerCase();

    // Filtrer les signalements
    this.SignalementsAffiche = this.Signalements.filter(signalement => {

      const contenu =
        signalement.reference + " " +
        signalement.categorie + " " +
        signalement.description + " " +
        signalement.quartier + " " +
        signalement.statut;

      return contenu.toLowerCase().includes(recherche);

    });

  }

}
