import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup
  constructor(private _builder: FormBuilder) {
    this.loginForm = this._builder.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
      recaptcha: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
  }
  get loginFormControls(){
    return this.loginForm.controls;
  }
  resolved(captchaKey: string): void{
    this.loginForm.controls.recaptcha.setValue(captchaKey);
  }
  submitLogin(event: any, form: FormGroup): void{

  }
}
