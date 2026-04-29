import { Component, OnInit } from '@angular/core';
import { DossierService } from 'src/app/core/services/dossier.service';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-vital',
  templateUrl: './vital.component.html',
  styleUrls: ['./vital.component.css']
})
export class VitalComponent implements OnInit {

  vitales: any[] = []; // ✅ avoid undefined error
  codeSecret: string = '';

  isInfirmier: boolean = false;

  form: any = {
    temperature: '',
    tension: '',
    frequenceCardiaque: ''
  };

  constructor(
    private dossierService: DossierService,
    private auth: AuthService
  ) {}

  ngOnInit() {

    const role = this.auth.getRole();

    // ✅ ONLY INFIRMIER CAN ADD
    this.isInfirmier = role === 'ROLE_INFIRMIER';

    this.loadData();
  }

  loadData() {

    const stored = localStorage.getItem('selectedPatient');

    if (stored) {
      // 👨‍⚕️ staff mode
      const data = JSON.parse(stored);

      this.vitales = data.donneesVitales || [];
      this.codeSecret = data.codeSecret;

    } else {
      // 👤 patient mode
      this.dossierService.getMyDossier().subscribe((data: any) => {

        this.vitales = data.donneesVitales || [];
        this.codeSecret = data.codeSecret;

      });
    }
  }

  addVitale() {

    if (!this.codeSecret) {
      alert("Code introuvable !");
      return;
    }

    this.dossierService.addVitale(this.codeSecret, this.form).subscribe({
      next: () => {
        alert("Ajout réussi !");
        this.loadData();
      },
      error: () => {
        alert("Erreur !");
      }
    });
  }
}