import { Component, OnInit } from '@angular/core';
import { FormGroup,Validators,FormBuilder} from '@angular/forms';


@Component({
  selector: 'app-verifyotp',
  templateUrl: './verifyotp.component.html',
  styleUrls: ['./verifyotp.component.css']
})
export class VerifyotpComponent implements OnInit {
  loginForm: FormGroup
  constructor(private _builder: FormBuilder) {
    this.loginForm = this._builder.group({
      username: ['', [Validators.required,
        Validators.maxLength(45),
        Validators.minLength(4)]],
        phone: ['', [Validators.required,Validators.pattern("^[0-9]{12,}$"),
        Validators.maxLength(12),
        Validators.minLength(12)]],
        otp: ['', [Validators.required, Validators.maxLength(4),Validators.minLength(4),Validators.pattern("^[0-9]{4,}$")]],

      });
      }
  ngOnInit(): void {
  }
  submitLogin(event: any, form: FormGroup): void{

  }
  get loginFormControls() {
    return this.loginForm.controls;
  }
}
