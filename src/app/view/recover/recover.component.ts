import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-recover',
  templateUrl: './recover.component.html',
  styleUrls: ['./recover.component.css']
})
export class RecoverComponent implements OnInit {
  loginForm: FormGroup
  showUpdate = false;
  constructor(private _builder: FormBuilder) {
    this.loginForm = this._builder.group({
      username: ['', [Validators.required,
        Validators.maxLength(45),
        Validators.minLength(4)]],
      phone: ['', [Validators.required,Validators.pattern("^[0-9]{12,}$"),
        Validators.maxLength(12),
        Validators.minLength(12)]],
      otp: ['', [Validators.required, Validators.maxLength(4),Validators.minLength(4),Validators.pattern("^[0-9]{4,}$")]],
      password: ['', [Validators.required, Validators.pattern("^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d]{8,}$")]],
      confirmpassword: ['', [Validators.required, Validators.pattern("^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d]{8,}$")]],
      recaptcha: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {

  }
  get loginFormControls() {
    return this.loginForm.controls;
  }
  resolved(captchaKey: string): void{
    this.loginForm.controls.recaptcha.setValue(captchaKey);
  }
  submitLogin(event: any, form: FormGroup): void{

  }
  submitRecover(event: any, form: FormGroup): void{
    this.showUpdate = true;
  }
}
