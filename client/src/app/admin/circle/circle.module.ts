// Modules
import { NgModule } from "@angular/core";
import { AdminRoutingModule } from "../admin-routing.module";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";

// Components
import { CreateCircleComponent } from "./create-circle/create-circle.component";
import { DisplayCircleComponent } from "./display-circle/display-circle.component";

// Services

@NgModule({
  imports: [
    AdminRoutingModule,
    FormsModule,
    CommonModule
  ],
  declarations: [
    CreateCircleComponent,
    DisplayCircleComponent
  ],
  providers: [

  ],
  exports: [
    CreateCircleComponent,
    DisplayCircleComponent
  ]
})
export class CircleModule { }
