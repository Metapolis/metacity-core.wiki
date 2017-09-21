import {Component, OnInit} from "@angular/core";
import { FormGroup, NgForm } from "@angular/forms";
import { Http } from "@angular/http";


import { HttpRequestService } from "../shared/http-request.service";
import { RequestForm } from "../common/request-form";


@Component({
  selector: "app-inscription",
  templateUrl: "./inscription.component.html",
  styleUrls: [],
})
export class InscriptionComponent implements OnInit{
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
   * @param {NgForm} userForm Ng Formular containing the info about the user
   */
  private onSubmit(userForm: NgForm) {
    const userMap: Map<string, string[]> = new Map<string, string[]>();
    this.submitted = true;
    userMap.set("username", [userForm.value.username]);
    userMap.set("password", [userForm.value.password]);
    userMap.set("email", [userForm.value.email]);
    userMap.set("address", [userForm.value.address]);
    userMap.set("avatarURL", [userForm.value.avatarURL]);
    console.log(userMap);

    const userRequestForm: RequestForm = new RequestForm("/users", userMap);
    console.log(userRequestForm);
    this.httpRequestService.postRequest(userRequestForm);
  }

  public ngOnInit() {

  }
}

