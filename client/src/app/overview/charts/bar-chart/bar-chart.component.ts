import { Component, Input, OnInit } from "@angular/core";

@Component({
  selector: "overview-bar-chart",
  templateUrl: "./bar-chart.component.html",
  styleUrls: ["./bar-chart.component.scss"]
})
export class BarChartComponent implements OnInit {
  @Input() public miaou: string;

  constructor() { }

  public ngOnInit() { }

}
