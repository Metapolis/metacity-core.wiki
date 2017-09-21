import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

import {InscriptionComponent} from "./inscription.component";

const overviewRoutes: Routes = [
  {
    path: "users", component: InscriptionComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(overviewRoutes)],
  exports: [RouterModule]
})
export class InscriptionRoutingModule { }
