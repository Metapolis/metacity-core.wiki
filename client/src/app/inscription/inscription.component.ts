import {Component, OnInit} from "@angular/core";
import { FormGroup, NgForm } from "@angular/forms";
import { Http } from "@angular/http";


import { HttpRequestService } from "../shared/http-request.service";
import { RequestForm } from "../common/request-form";
import { SaveUser } from "./save-user";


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
    //const userMap: Map<string, string[]> = new Map<string, string[]>();
    const path: string = "/users";
    const saveUser: SaveUser = new SaveUser();
    saveUser.username = userForm.value.username;
    saveUser.password = userForm.value.password;
    saveUser.email = userForm.value.email;
    saveUser.address = userForm.value.address;
    saveUser.avatarURL = userForm.value.avatarURL;

    this.submitted = true;

    this.httpRequestService.postRequest(path, saveUser);
  }

  public ngOnInit() {

  }
}

