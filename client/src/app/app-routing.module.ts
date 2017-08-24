import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

// Import the components bellow
import { NotFound404Component } from "./not-found-404/not-found-404.component";
import { HomeComponent } from "./home/home.component";
import { LoginComponent } from "./login/login.component";
import { RegisterComponent } from "./register/register.component";
import { DbaccidentComponent } from "./dashboard/dbaccident/dbaccident.component";
import { DbelectionComponent } from "./dashboard/dbelection/dbelection.component";
import { DbtweetComponent } from "./dashboard/dbtweet/dbtweet.component";
import { CatalogComponent } from "./catalog/catalog.component";

const routes: Routes = [
  // Redirect root to home
  {path: "", redirectTo: "/home", pathMatch: "full"},
  {path: "home", component: HomeComponent},
  // Real pages
  {path: "catalog", component: CatalogComponent},
  {path: "contact", component: NotFound404Component},
  {path: "tweets", component: DbtweetComponent},
  {path: "accidents", component: DbaccidentComponent},
  {path: "elections", component: DbelectionComponent},
  {path: "register", component: RegisterComponent},
  {path: "login", component: LoginComponent},
  {path: "faq", component: NotFound404Component},
  {path: "cgu", component: NotFound404Component},
  {path: "terms-of-use", component: NotFound404Component},
  {path: "404", component: NotFound404Component},
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes),
  ],
  exports: [ RouterModule ]
})
export class AppRoutingModule {}
