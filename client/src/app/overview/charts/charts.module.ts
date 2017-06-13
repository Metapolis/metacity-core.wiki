// Modules
import { NgModule } from "@angular/core";

// Components
import { PieChartComponent } from "./pie-chart/pie-chart.component";
import { BarChartComponent } from "./bar-chart/bar-chart.component";
import { PlotChartComponent } from "./plot-chart/plot-chart.component";

@NgModule({
  imports: [],
  declarations: [
    PieChartComponent,
    BarChartComponent,
    PlotChartComponent
  ],
  providers: [],
  exports: [
    PieChartComponent,
    BarChartComponent
  ]
})
export class ChartsModule { }
