// Modules
import { NgModule } from "@angular/core";

// Components

import {FormsModule} from "@angular/forms";
import{ InscriptionComponent } from "./inscription.component";
import { CommonModule } from "@angular/common";
import { InscriptionRoutingModule } from "./inscription-routing.module";
import { EqualValidator } from "./password-match-validator";
import { AsyncValidator } from "./email-unicity-validator";

// Services

@NgModule({
  imports: [
    InscriptionRoutingModule,
    FormsModule,
    CommonModule,

  ],
  declarations: [
    InscriptionComponent,
    EqualValidator,
    AsyncValidator
  ],
  providers: [
  ],
  exports: [
    InscriptionComponent
  ]
})
export class InscriptionModule { }
