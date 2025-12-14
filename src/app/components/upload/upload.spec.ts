import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.css']
})
export class UploadComponent {
  selectedFile: File | null = null;

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
    console.log('Fichier sélectionné :', this.selectedFile?.name);
  }

  onUpload() {
    if (this.selectedFile) {
      alert(`Fichier "${this.selectedFile.name}" uploadé avec succès !`);
    } else {
      alert('Veuillez sélectionner un fichier.');
    }
  }
}
