import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;

      if (email === 'ahmedRH@gmail.com' && password === '123456') {
        localStorage.setItem('role', 'rh'); 
        localStorage.setItem('user', email);

        alert('Connexion RH réussie ! Redirection vers Dashboard...');
        this.router.navigate(['/dashboard']); 
      } else {
        localStorage.setItem('role', 'user'); 
        localStorage.setItem('user', email);

        alert('Connexion utilisateur réussie ! Redirection vers Upload...');
        this.router.navigate(['/upload']);  
      }
    }
  }
}
