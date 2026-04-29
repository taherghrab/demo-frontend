import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  role: string | null = null;
  isLogged = false;
  username: string = '';

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit() {
    this.updateState();
  }

  updateState() {
    this.isLogged = this.auth.isLoggedIn();
    this.role = this.auth.getRole();
    this.username = this.auth.getUsername(); // add this method to AuthService
  }

  // in navbar.component.ts
logout() {
  this.auth.logout();
  localStorage.removeItem('selectedPatient'); // clear selected patient
  this.updateState();
  this.router.navigate(['/']);
}
}