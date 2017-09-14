// Modules
import { NgModule } from "@angular/core";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { AdminRoutingModule } from "./admin-routing.module";

import { CircleModule } from "./circle/circle.module";

// Components
import { AdminComponent } from "./admin.component";

// Services


@NgModule({
  imports: [
    AdminRoutingModule,
    CircleModule
  ],
  declarations: [
    AdminComponent,
  ],
  providers: [

  ],
  exports: [
  ]
})
export class AdminModule { }
