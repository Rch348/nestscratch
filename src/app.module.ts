import { Module } from "@nestjs/common";
import { AppController } from './app.controller'

// Module : toute application doit avoir un module (contenant un contrôleur).
@Module({
  // Lorsque l'app démarre, elle recherche tous les contrôleurs listés dans cet array et créera automatiquement une instance de toutes les classes Controller.
  // Puis recherche tous les décorateurs utilisés ici et met en place des gestionnaires de routes pour chaque décorateur différent utilisé.
  controllers: [AppController]

})
export class AppModule {}