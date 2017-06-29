// Modules
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";

// Components
import { ThreeColumnsTemplateComponent } from "./three-columns/three-columns-template.component";
import { TwoColumnsTemplateComponent } from "./two-columns/two-columns-template.component";
import { TweetsDashTemplateComponent } from "./tiled/tweets-dash-template/tweets-dash-template.component";
import { SimpleTileComponent } from "./tiled/simple-tile/simple-tile.component";

// Services

@NgModule({
  imports: [],
  declarations: [
    ThreeColumnsTemplateComponent,
    TwoColumnsTemplateComponent,
    TweetsDashTemplateComponent,
    SimpleTileComponent
  ],
  providers: [],
  exports: [
    ThreeColumnsTemplateComponent,
    TwoColumnsTemplateComponent,
    TweetsDashTemplateComponent,
  ]
})
export class TemplatesModule { }
