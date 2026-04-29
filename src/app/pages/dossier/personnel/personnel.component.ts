import { Component, OnInit } from '@angular/core';
import { DossierService } from 'src/app/core/services/dossier.service';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-personnel',
  templateUrl: './personnel.component.html',
  styleUrls: ['./personnel.component.css']
})
export class PersonnelComponent implements OnInit {

  codeSecret: string = '';
  form: any = {};
  isPatient: boolean = false;
  editMode: boolean = false;

  constructor(
    private dossierService: DossierService,
    private auth: AuthService
  ) {}

  ngOnInit() {
    const role = this.auth.getRole();
    this.isPatient = role === 'ROLE_PATIENT';

    if (this.isPatient) {
      // ── PATIENT: always load his own data, ignore localStorage
      this.loadPatientData();

    } else {
      // ── DOCTOR / STAFF: load selected patient from localStorage
      const stored = localStorage.getItem('selectedPatient');

      if (stored) {
        const data = JSON.parse(stored);
        this.codeSecret = data.codeSecret;
        this.form = data.donneesPersonnelles || {};
      } else {
        // no patient selected yet
        this.form = {};
        this.codeSecret = '';
      }
    }
  }

  loadPatientData() {
    this.dossierService.getMyDossier().subscribe({
      next: (data: any) => {
        this.codeSecret = data.codeSecret;
        this.form = data.donneesPersonnelles || {};

        // if donneesPersonnelles is empty, load from /personal endpoint
        if (!this.form.nom) {
          this.loadPersonal();
        }
      },
      error: () => {
        console.log('Error loading dossier');
      }
    });
  }

  loadPersonal() {
    this.dossierService.getPersonal(this.codeSecret).subscribe({
      next: (data: any) => {
        this.form = data;
      },
      error: () => {
        this.form = {
          nom: '',
          prenom: '',
          age: '',
          groupeSanguin: '',
          allergies: '',
          antecedents: ''
        };
      }
    });
  }

  save() {
    if (!this.codeSecret) {
      alert('Code introuvable !');
      return;
    }

    this.dossierService.savePersonal(this.codeSecret, this.form).subscribe({
      next: () => {
        alert('Données enregistrées !');
        this.editMode = false;
      },
      error: () => {
        alert('Erreur !');
      }
    });
  }

  toggleEdit() {
    this.editMode = !this.editMode;
  }
  // in recherche.component.ts — when doctor clicks on a patient

}