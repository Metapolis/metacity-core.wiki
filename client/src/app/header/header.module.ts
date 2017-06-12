// Modules
import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { CollapseModule } from "ngx-bootstrap/collapse";
import { CommonModule } from "@angular/common";
import { AppRoutingModule } from "../app-routing.module";
import { FormsModule } from "@angular/forms";

import { SharedModule } from "../shared/shared.module";

// Components
import { VisualisationFormComponent } from "./visualisation-form/visualisation-form.component";
import { HeaderComponent } from "./header.component";
import { BreadcrumbComponent } from "./breadcrumb/breadcrumb.component";

// Services

@NgModule({
  imports: [
    BrowserModule,
    CollapseModule.forRoot(),
    CommonModule,
    AppRoutingModule,
    FormsModule,
    SharedModule
  ],
  declarations: [
    VisualisationFormComponent,
    HeaderComponent,
    BreadcrumbComponent,
  ],
  exports: [
    HeaderComponent,
    VisualisationFormComponent,
  ]
})
export class HeaderModule { }
