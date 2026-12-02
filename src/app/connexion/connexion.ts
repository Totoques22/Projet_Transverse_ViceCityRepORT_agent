import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-connexion',
  imports: [FormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion {
  // Informations saisies par l'utilisateur
  email: string = '';
  motDePasse: string = '';

  // Message affiché a l'utilisateur
  message: string = '';

  // Adresse API
  API = 'http://localhost:3000/api/connexion';

  //récupere le service HttpClient
  constructor(private http: HttpClient) {}

  seConnecter(){

    // Préparation des informations a envoyer
    const donnees = {
      email: this.email,
      motDePasse: this.motDePasse
    };

    // Test erreur
    console.log('Email envoyé :', donnees.email);
    console.log('Mot de passe envoyé :', donnees.motDePasse);

    // Envoi de la requête POST à l'API
    this.http.post<any>(this.API, donnees).subscribe({

      // Si l'API répond correctement
      next: (reponse) => {

        console.log('Réponse de connexion :', reponse);

        // Récupération du jeton
        localStorage.setItem('jeton', reponse.jeton);

        // Récupération des informations utilisateur
        localStorage.setItem(
          'utilisateur',
          JSON.stringify(reponse.utilisateur)
        );

        this.message = 'Connexion réussie';
        //test de fonctionalité du message
        console.log('Message actuel :', this.message);
      },

      // Si l'API renvoie une erreur
      error: (erreur) => {

        console.log('Erreur de connexion :', erreur);

        this.message = 'Identifiants incorrects ou erreur de connexion.';

      }

    });

  }
}
