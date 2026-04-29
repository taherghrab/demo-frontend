import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './pages/about/about.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { RechercheComponent } from './pages/recherche/recherche.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { PersonnelComponent } from './pages/dossier/personnel/personnel.component';
import { VitalComponent } from './pages/dossier/vital/vital.component';
import { ExamenComponent } from './pages/dossier/examens/examens.component';
import { ConsultationComponent } from './pages/dossier/consultations/consultations.component';

const routes: Routes = [

  { path: '', component: AboutComponent },

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // 🔥 DOSSIER PAGES
  { path: 'dossier/personnel', component: PersonnelComponent },
  { path: 'dossier/vital', component: VitalComponent },
  { path: 'dossier/consultations', component: ConsultationComponent },
  { path: 'dossier/examens', component: ExamenComponent },

  { path: 'recherche', component: RechercheComponent },];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
