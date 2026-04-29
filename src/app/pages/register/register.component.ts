import { Component } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';
import { Router } from '@angular/router';
interface RoleOption {
  label: string;
  value: string;
}

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  // 🔹 FORM DATA
  email = '';
  password = '';
  role = 'ROLE_PATIENT';
  registrationNumber = '';

  // 🔹 UI MESSAGES
  successMsg = '';
  errorMsg = '';

  // 🔹 ROLES (CLEAN + SCALABLE)
  roles: RoleOption[] = [
    { label: 'Patient', value: 'ROLE_PATIENT' },
    { label: 'Médecin', value: 'ROLE_MEDECIN' },
    { label: 'Infirmier', value: 'ROLE_INFIRMIER' },
    { label: 'Agent médical', value: 'ROLE_AGENT' }
  ];

  constructor(private auth: AuthService, private router: Router) {}

  onRegister() {

  const data: any = {
    email: this.email,
    password: this.password,
    role: this.role
  };

  if (this.role !== 'ROLE_PATIENT') {
    data.registrationNumber = this.registrationNumber;
  }

  this.auth.register(data).subscribe({

    next: () => {

      // 🟢 CASE 1: PATIENT → AUTO LOGIN
      if (this.role === 'ROLE_PATIENT') {

        const loginData = {
          email: this.email,
          password: this.password
        };

        this.auth.login(loginData).subscribe({

          next: (token: any) => {

            this.auth.saveToken(token);

            // 🔄 redirect
            this.router.navigate(['/dossier/personnel']).then(() => {
              // 🔥 refresh navbar
              window.location.reload();
            }

            // 🔥 refresh navbar
            );},

          error: () => {
            this.errorMsg = "Erreur lors de la connexion automatique";
          }
        });

      } else {

        // 🔴 CASE 2: STAFF
        this.successMsg =
          "Compte créé. En attente de validation par l’administrateur.";

      }

      this.errorMsg = '';
    },

    error: () => {
      this.errorMsg = "Erreur lors de l'inscription";
      this.successMsg = '';
    }
  });
}
}