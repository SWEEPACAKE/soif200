// Imports dans le moteur d'angular
import { Component, ChangeDetectorRef } from '@angular/core';

// Import des composants custom
import { Menu } from './components/menu/menu';
import { Header } from './components/header/header';
import { Services } from './components/services/services';
import { Tarifs } from './components/tarifs/tarifs';
import { Contact } from "./components/contact/contact";
import { Footer } from "./components/footer/footer";

// Ancien import des données depuis fichier JSON
import * as jsonData from './assets/data.json';

// Import des services
import { DataService } from './data-service';

@Component({
  selector: 'app-root',
  imports: [Menu, Header, Services, Tarifs, Contact, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title: string = 'soif200';

  dataMenu: any[] = [];
  dataServices: any[] = [];
  dataTarifs: any[] = [];

  constructor(private data: DataService, private cdr: ChangeDetectorRef) {
    this.data.getJsonData().subscribe({
      next: (response) => {
        let result = JSON.parse(response);
        // Assignation des valeurs directement avec la clé du tableau JSON
        // Plutôt qu'un push pour qu'Angular détecte bien le changement.
        this.dataMenu = result.menu;
        this.dataServices = result.services;
        this.dataTarifs = result.tarifs;

        // On déclenche le ChangeDetectorRef à la main pour qu'il relise les données et détecte les changements.
        this.cdr.detectChanges();
      },
      // Si on a eu une erreur lors de la requête HTTP, on log l'erreur en console
      error: (err) => {
        switch(err.status) {
          case 401:
            console.log('Erreur 401 : Token manquant');
            break;
          case 403:
            console.log('Erreur 403 : Accès interdit');
            break;
        }
      }
    });
  }
}