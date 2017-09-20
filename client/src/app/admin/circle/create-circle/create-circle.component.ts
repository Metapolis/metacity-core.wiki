import { Component, OnInit } from "@angular/core";
import { FormGroup, NgForm } from "@angular/forms";
import { Http } from "@angular/http";

import { HttpRequestService } from "../../../shared/http-request.service";
import { RequestForm } from "../../../common/request-form";

@Component({
  selector: "circle-create-circle",
  templateUrl: "./create-circle.component.html",
  styleUrls: [],
})
export class CreateCircleComponent implements OnInit {
  private submitted = false;

  constructor(private httpRequestService: HttpRequestService) {
  }

  private onSubmit(circleForm: NgForm) {
    const circleMap: Map<string, string[]> = new Map<string, string[]>();
    this.submitted = true;
    circleMap.set("name", [circleForm.value.nom]);
    circleMap.set("roles", [JSON.stringify([circleForm.value.role])]);
    circleMap.set("description", [circleForm.value.description]);
    circleMap.set("avatarURL", [circleForm.value.avatarURL]);
    console.log(circleMap);
    const circleRequestForm: RequestForm = new RequestForm("collectivity/prout/circle", circleMap);
    console.log(circleRequestForm);
    // remplir la map avec les elements du formulaire
    this.httpRequestService.postRequest(circleRequestForm);
  }

  public ngOnInit() {

  }

}
