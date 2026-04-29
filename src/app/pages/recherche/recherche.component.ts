import { Component } from '@angular/core';
import { DossierService } from 'src/app/core/services/dossier.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recherche',
  templateUrl: './recherche.component.html',
  styleUrls: ['./recherche.component.css']
})
export class RechercheComponent {

  code: string = '';

  constructor(
    private dossierService: DossierService,
    private router: Router
  ) {}

  search() {

    this.dossierService.getDossierByCode(this.code).subscribe({

      next: (data: any) => {

        localStorage.setItem('selectedPatient', JSON.stringify(data));

        this.router.navigate(['/dossier/personnel']);
      },

      error: () => {
        alert("Patient non trouvé");
      }

    });
  }
   selectPatient(patient: any) {
  localStorage.setItem('selectedPatient', JSON.stringify(patient));
  this.router.navigate(['/dossier/personnel']);
}
}