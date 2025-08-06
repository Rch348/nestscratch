import { Controller, Get } from '@nestjs/common';

// Décorateur dit à Nest qu'une classe est créée pour faire office de contrôleur dans l'app.
// Toutes les routes à l'intérieur d'un décorateur Controller sont appliquées à tous les gestionnaires de route définies dans ce contrôleur.
@Controller('/app')
export class AppController {
  // Toutes les méthodes gèrent un type de requête entrante et en théorie, ont une route différente.

  // @Get() : crée des gestionnaires de route répondant aux requêtes entrantes ayant une méthode HTTP GET.
  @Get(
    // Si contient une route, nécessité de la rajouter dans l'url (http://localhost:3000/app/route)
    '/route'
  )
  getRootRoute() {
    return 'Hi world!';
  }

  @Get ('/goodbye')
  getGoodbye() {
    return 'Goodbye world!';
  }
}