import { Component, OnInit } from "@angular/core";
import { FormGroup, NgForm } from "@angular/forms";
import { Http } from "@angular/http";

import { HttpRequestService } from "../../../shared/http-request.service";
import { RequestForm } from "../../../common/request-form";

@Component({
  selector: "app-circle-create-circle",
  templateUrl: "./create-circle.component.html",
  styleUrls: [],
})
export class CreateCircleComponent implements OnInit {
  private submitted = false;

  public circleMap: Map<string, string[]> = new Map<string, string[]>();

  private circleRequestForm: RequestForm = new RequestForm("", this.circleMap);

  constructor(private httpRequestService: HttpRequestService) {
  }

  private onSubmit(circleForm: NgForm) {
    this.submitted = true;
    console.log(circleForm.value);
    // remplir la map avec les elements du formulaire
    this.httpRequestService.postRequest(this.circleRequestForm);
  }

  public ngOnInit() {

  }

}
