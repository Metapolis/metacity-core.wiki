import { Directive, forwardRef, Attribute } from "@angular/core";
import { NG_ASYNC_VALIDATORS, Validator, AbstractControl } from "@angular/forms";
import { Observable } from "rxjs/Rx";
@Directive({
  selector: "[unicity][formControlName], [unicity][ngModel]",
  providers: [
    {
      provide: NG_ASYNC_VALIDATORS,
      useExisting: forwardRef(() => UniqueValidator), multi: true
    }
  ]
})

export class UniqueValidator implements Validator {
  constructor(@Attribute("unicity") public unicity: string){}

  validate( c : AbstractControl ) : Promise<{[key : string] : any}>|Observable<{[key : string] : any}> {
    return this.validateUniqueEmailPromise(c.value);
  }

  /*validateUniqueEmailObservable( email : string ) {

    return new Observable(observer => {
      console.log('validate');
      if( email === "error@gmail.com" ) {
        observer.next({asyncInvalid: true});
      } else {
        observer.next(null);
      }
    });
  }*/

  validateUniqueEmailPromise( email : string ) {
    return new Promise(resolve => {
      setTimeout(() => {
        if( email === "error@gmail.com" ) {
          resolve({
            asyncInvalid: true
          })
        } else {
          resolve(null);
        }
      }, 4000);
    })
  }

}
