// Modules
import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { CollapseModule } from "ngx-bootstrap/collapse";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Ng2BreadcrumbModule } from "ng2-breadcrumb/ng2-breadcrumb";

import { AppRoutingModule } from "../app-routing.module";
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
    SharedModule,
    Ng2BreadcrumbModule.forRoot()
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
