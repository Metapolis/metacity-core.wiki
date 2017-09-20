import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

import { AdminComponent } from "./admin.component";
import { CreateCircleComponent } from "./circle/create-circle/create-circle.component";

const overviewRoutes: Routes = [
  {
    path: "admin", component: AdminComponent,
    children: [
      {path: "create-circle", component: CreateCircleComponent}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(overviewRoutes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
