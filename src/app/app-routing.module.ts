import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { NotfoundComponent } from './Components/notfound/notfound.component';
import { LoginComponent } from './Components/Auth/login/login.component';
import { TeacherHomeComponent } from './Components/Home/teacher-home/teacher-home.component';
import { SigninComponent } from './Components/Auth/signin/signin.component';
import { signinGuard } from './guards/signin.guard';
import { FreezeStudentComponent } from './Components/Worker/freeze-student/freeze-student.component';

const routes: Routes = [
  {path: '', redirectTo: 'login', pathMatch: 'full'},
  {path: 'login', component: LoginComponent, title: 'Login'},
  {path: 'signin',canActivate:[signinGuard], component: SigninComponent, title: 'Sign in'},
  {path: 'thome',canActivate:[authGuard], component: TeacherHomeComponent, title: 'Home'},
  {path: 'test', component: FreezeStudentComponent, title: 'Test'},
  {path: '**', component: NotfoundComponent, title: 'NotFound'}

];

@NgModule({
    imports: [RouterModule.forRoot(routes,{useHash: true})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
