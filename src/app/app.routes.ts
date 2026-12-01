import { Routes } from '@angular/router';
import { ListeSignalement } from './liste-signalement/liste-signalement';
import { Connexion } from './connexion/connexion';

export const routes: Routes = [
    { path: 'signalement', component: ListeSignalement },
    { path: 'connexion', component: Connexion },
];
