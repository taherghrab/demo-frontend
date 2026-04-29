import { Component, OnInit,ViewEncapsulation } from '@angular/core';
import { DossierService } from 'src/app/core/services/dossier.service';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-examen',
  templateUrl: './examen.component.html',
  styleUrls: ['./examen.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class ExamenComponent implements OnInit {

  examens: any[] = []; // ✅ IMPORTANT (fix error)
  codeSecret: string = '';

  isAgent: boolean = false;

  form: any = {
    type: '',
    description: '',
    file: null
  };

  constructor(
    private dossierService: DossierService,
    private auth: AuthService
  ) {}

  ngOnInit() {

    const role = this.auth.getRole();

    // ✅ ONLY AGENT CAN ADD
    this.isAgent = role === 'ROLE_AGENT';

    this.loadData();
  }

  loadData() {

    const stored = localStorage.getItem('selectedPatient');

    if (stored) {
      // 👨‍⚕️ doctor/agent mode
      const data = JSON.parse(stored);

      this.examens = data.examens || [];
      this.codeSecret = data.codeSecret;

    } else {
      // 👤 patient mode
      this.dossierService.getMyDossier().subscribe((data: any) => {

        this.examens = data.examens || [];
        this.codeSecret = data.codeSecret;

      });
    }
  }

  onFileSelected(event: any) {
    this.form.file = event.target.files[0];
  }

  addExamen() {

    if (!this.codeSecret) {
      alert("Code introuvable !");
      return;
    }

    const formData = new FormData();
    formData.append('type', this.form.type);
    formData.append('description', this.form.description);
    formData.append('file', this.form.file);

    this.dossierService.addExamen(this.codeSecret, formData).subscribe({
      next: () => {
        alert("Examen ajouté !");
        this.loadData();
      },
      error: () => {
        alert("Erreur !");
      }
    });
  }
}