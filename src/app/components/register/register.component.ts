import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  registerForm: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router) {
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (!this.registerForm.valid) return;
    this.http.post<any>('http://localhost:5000/register', this.registerForm.value)
      .subscribe({
        next: (res) => {
          localStorage.setItem('username', res.username);
          alert('Inscription réussie ! Redirection vers Upload CV…');
          this.router.navigate(['/upload']);
        },
        error: (err) => {
          console.error(err);
          alert(err?.error?.error || 'Erreur lors de l’inscription');
        }
      });
  }
}
