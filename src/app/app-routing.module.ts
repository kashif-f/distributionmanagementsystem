import { VerifyotpComponent } from './view/verifyotp/verifyotp.component';
import { NotfoundComponent } from './view/notfound/notfound.component';
import { RecoverComponent } from './view/recover/recover.component';
import { LoginComponent } from './view/login/login.component';
import { HomeComponent } from './view/home/home.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'otp',
    component: VerifyotpComponent
  },
  {
    path: 'recover',
    component: RecoverComponent
  },
  { path: '**', redirectTo: '/404' },
  {
    path: '404',
    component: NotfoundComponent
  },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
