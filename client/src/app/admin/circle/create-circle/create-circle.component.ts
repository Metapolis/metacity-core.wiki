import {Component} from '@angular/core';
import {NgForm} from '@angular/forms';

@Component({
  selector: "circle-create-circle",
  templateUrl: "./create-circle.component.html",
  styleUrls: [],
})
export class CreateCircleComponent {
  onSubmit(f: NgForm) {
    console.log(f.value);  // { first: '', last: '' }
    console.log(f.valid);  // false}
  }
}
