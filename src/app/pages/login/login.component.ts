import { Component } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = '';
  password = '';
  errorMsg = '';

  constructor(private auth: AuthService, private router: Router) {}

  onLogin() {

    const data = {
      email: this.email,
      password: this.password
    };

    this.auth.login(data).subscribe({

     next: (token: any) => {

  // save token
  this.auth.saveToken(token);

  // get role
  const role = this.auth.getRole();

  // redirect based on role
  
    this.router.navigate(['/dossier/personnel']).then(() => {
      window.location.reload();
    });

},

      error: (err) => {

        if (err.error && err.error.message === "Account not approved") {
          this.errorMsg = "Votre compte est en attente de validation par l’administrateur";
        } else {
          this.errorMsg = "Email ou mot de passe incorrect";
        }
      }
    });
  }
}