import {Component, OnInit} from "@angular/core";
import {FormControl, FormGroup, NgForm} from "@angular/forms";
import { Http } from "@angular/http";


import { HttpRequestService } from "../shared/http-request.service";
import { RequestForm } from "../common/request-form";
import { SaveUser } from "./save-user";
import {Validator} from "@angular/forms";
import {EqualValidator} from "./password-match-validator";
import { Router} from "@angular/router";

@Component({
  selector: "app-inscription",
  templateUrl: "./inscription.component.html",
  styleUrls: ["./inscription.component.scss"],
})
export class InscriptionComponent implements OnInit{
  private submitted = false;

  /**
   * Class constructor
   *
   * @param {HttpRequestService} httpRequestService
   */
  constructor(private httpRequestService: HttpRequestService,private router: Router) {

  }

  /**
   * Redirect users from the form to ./home
   *
   */
  redirect(){
    this.router.navigate(['./home']);
  }

  /**
   * Store the data from the form and post it to the server
   *
   * @param {NgForm} userForm Ng Formular containing the info about the user
   */
  private onSubmit(userForm: NgForm) {
    const path: string = "users";
    const saveUser: SaveUser = new SaveUser();
    saveUser.firstname = userForm.value.firstname;
    saveUser.lastname = userForm.value.lastname;
    saveUser.password = userForm.value.password;
    saveUser.confirmpassword = userForm.value.confirmpassword;
    saveUser.email = userForm.value.email;
    saveUser.address = userForm.value.address;
    saveUser.avatarURL = userForm.value.avatarURL;

    this.submitted = true;

    this.httpRequestService.postRequest(path, saveUser);
  }

  public ngOnInit() {
  }
}

