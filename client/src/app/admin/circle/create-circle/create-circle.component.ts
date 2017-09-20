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

/**
 * Component to create circles
 */
export class CreateCircleComponent implements OnInit {
  private submitted = false;

  /**
   * Class constructor
   *
   * @param {HttpRequestService} httpRequestService
   */
  constructor(private httpRequestService: HttpRequestService) {
  }

  /**
   * Store the data from the form and post it to the server
   *
   * @param {NgForm} circleForm Ng Formular containing the info about the circle
   */
  private onSubmit(circleForm: NgForm) {
    const circleMap: Map<string, string[]> = new Map<string, string[]>();
    this.submitted = true;
    circleMap.set("name", [circleForm.value.nom]);
    circleMap.set("roles", [JSON.stringify([circleForm.value.role])]);
    circleMap.set("description", [circleForm.value.description]);
    circleMap.set("avatarURL", [circleForm.value.avatarURL]);
    console.log(circleMap);
    // accessKey is static at the moment, will be dynamic and linked to collectivities in further versions
    const circleRequestForm: RequestForm = new RequestForm("collectivities/accessKey/circle", circleMap);
    console.log(circleRequestForm);
    this.httpRequestService.postRequest(circleRequestForm);
  }

  public ngOnInit() {

  }

}
