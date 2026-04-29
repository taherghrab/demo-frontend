import { Component, OnInit } from '@angular/core';
import { DossierService } from 'src/app/core/services/dossier.service';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-consultation',
  templateUrl: './consultation.component.html',
  styleUrls: ['./consultations.component.css']
})
export class ConsultationComponent implements OnInit {

  consultations: any[] = [];
  codeSecret: string = '';

  isPatient: boolean = false;
  isMedecin: boolean = false;

  // FORM
  form: any = {
    diagnosticTitre: '',
    diagnosticDescription: '',
    medicaments: [
      {
        nom: '',
        dosage: '',
        duree: ''
      }
    ]
  };

  constructor(
    private dossierService: DossierService,
    private auth: AuthService
  ) {}

  ngOnInit() {

  const role = this.auth.getRole();

  this.isMedecin = role === 'ROLE_MEDECIN';
  this.isPatient = role === 'ROLE_PATIENT';

  const stored = localStorage.getItem('selectedPatient');

  if (stored) {
    const data = JSON.parse(stored);

    this.consultations = data.consultations || [];
    this.codeSecret = data.codeSecret;

  } else {
    this.loadData();
  }
}
  loadData() {
    this.dossierService.getMyDossier().subscribe((data: any) => {

      this.consultations = data.consultations || [];
      this.codeSecret = data.codeSecret;

    });
  }

  // ➕ ADD CONSULTATION
  addConsultation() {

    if (!this.codeSecret) {
      alert("Code introuvable !");
      return;
    }

    this.dossierService.addConsultation(this.codeSecret, this.form).subscribe({
      next: () => {
        alert("Consultation ajoutée !");
        this.loadData();
      },
      error: () => {
        alert("Erreur !");
      }
    });
  }

  // ➕ ADD MEDICAMENT FIELD
  addMedicament() {
    this.form.medicaments.push({
      nom: '',
      dosage: '',
      duree: ''
    });
  }
}