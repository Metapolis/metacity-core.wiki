import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

// Import the components bellow
import { NotFound404Component } from "./not-found-404/not-found-404.component";
import { HomeComponent } from "./home/home.component";
import { LoginComponent } from "./login/login.component";
import { RegisterComponent } from "./register/register.component";
import { CatalogComponent } from "./catalog/catalog.component";
import { DbaccidentComponent } from "./dashboard/dbaccident/dbaccident.component";
import { DbelectionComponent } from "./dashboard/dbelection/dbelection.component";
import { DbtweetComponent } from "./dashboard/dbtweet/dbtweet.component";

const routes: Routes = [
  // Redirect root to home
  {path: "", redirectTo: "/home", pathMatch: "full"},
  {path: "home", component: HomeComponent},
  // Real pages
  {path: "catalog", component: CatalogComponent},
  {path: "contact", component: NotFound404Component},
  {path: "register", component: RegisterComponent, data: { state: "register" } },
  {path: "login", component: LoginComponent, data: { state: "login" } },
  {path: "faq", component: NotFound404Component},
  {path: "cgu", component: NotFound404Component},
  {path: "terms-of-use", component: NotFound404Component},
  {path: "404", component: NotFound404Component},
  {path: "overview/accidents", component: DbaccidentComponent, data: { state: "overview/accidents" } },
  {path: "overview/elections", component: DbelectionComponent, data: { state: "overview/elections" } },
  {path: "overview/tweets", component: DbtweetComponent, data: { state: "overview/tweets" } },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes),
  ],
  exports: [ RouterModule ]
})
export class AppRoutingModule {}
