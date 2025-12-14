import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.css']
})
export class UploadComponent implements OnInit {
  selectedFile: File | null = null;
  username = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.username = localStorage.getItem('username') || '';
    if (!this.username) {
      alert('Veuillez vous connecter / vous inscrire');
      this.router.navigate(['/login']);
    }
  }

  onFileSelected(evt: any) {
    this.selectedFile = evt.target.files?.[0] || null;
  }

  onUpload() {
    if (!this.selectedFile) return alert('Veuillez sélectionner un fichier PDF');

    const formData = new FormData();
    formData.append('file', this.selectedFile);
    formData.append('username', this.username);

    this.http.post<any>('http://localhost:5000/upload', formData)
      .subscribe({
        next: (res) => {
          alert(`CV envoyé ! merci de patienter on vas vous contacter des que possible `);
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          console.error(err);
          alert(err?.error?.error || 'Erreur lors de l’envoi du CV');
        }
      });
  }
}
