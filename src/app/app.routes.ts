import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { UploadComponent } from './components/upload/upload.component';
import { LandingPageComponent } from './components/landing-page/landing-page.component'; // 👈 nouvelle landing page
import { rhGuard } from './guards/rh.guard';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent, // garde ton menu et sidebar
    children: [
      { path: 'landing-page', component: LandingPageComponent }, // 👈 page d'accueil par défaut
      { path: 'register', component: RegisterComponent },
      { path: 'login', component: LoginComponent },
      { path: 'dashboard', component: DashboardComponent, canActivate: [rhGuard] },
      { path: 'upload', component: UploadComponent }
    ]
  }
];
