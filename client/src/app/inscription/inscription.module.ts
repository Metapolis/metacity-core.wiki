// Modules
import { NgModule } from "@angular/core";

// Components

import {FormsModule} from "@angular/forms";
import{ InscriptionComponent } from "./inscription.component";
import { CommonModule } from "@angular/common";
import { InscriptionRoutingModule } from "./inscription-routing.module";

// Services

@NgModule({
  imports: [
    InscriptionRoutingModule,
    FormsModule,
    CommonModule
  ],
  declarations: [
    InscriptionComponent
  ],
  providers: [
  ],
  exports: [
    InscriptionComponent
  ]
})
export class InscriptionModule { }
