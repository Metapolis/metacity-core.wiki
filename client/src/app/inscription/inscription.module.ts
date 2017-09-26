// Modules
import { NgModule } from "@angular/core";

// Components

import {FormsModule} from "@angular/forms";
import{ InscriptionComponent } from "./inscription.component";
import { CommonModule } from "@angular/common";
import { InscriptionRoutingModule } from "./inscription-routing.module";
import { EqualValidator } from "./equal-validator";

// Services

@NgModule({
  imports: [
    InscriptionRoutingModule,
    FormsModule,
    CommonModule,

  ],
  declarations: [
    InscriptionComponent,
    EqualValidator
  ],
  providers: [
  ],
  exports: [
    InscriptionComponent
  ]
})
export class InscriptionModule { }
