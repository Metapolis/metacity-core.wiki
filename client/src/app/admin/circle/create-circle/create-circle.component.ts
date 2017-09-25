import { Component, OnInit } from "@angular/core";
import { FormGroup, NgForm } from "@angular/forms";
import { Http } from "@angular/http";

import { HttpRequestService } from "../../../shared/http-request.service";
import { RequestForm } from "../../../common/request-form";
import {SaveCircle} from "./save-circle";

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
   * Store the data from the form into a saveCircle object and post it to the server
   *
   * @param {NgForm} circleForm Ng Formular containing the info about the circle
   */
  private onSubmit(circleForm: NgForm) {
    const saveCircle = new SaveCircle();
    saveCircle.name = circleForm.value.nom;
    saveCircle.roles = [circleForm.value.role];
    saveCircle.description = circleForm.value.description;
    saveCircle.avatarURL = circleForm.value.avatarURL;
    this.submitted = true;
    this.httpRequestService.postRequest("collectivities/accessKey/circle",saveCircle);
  }

  public ngOnInit() {

  }

}
