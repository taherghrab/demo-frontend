import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DossierService {

  private api = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // 1️⃣ get dossier (for code)
  getMyDossier() {
    return this.http.get(`${this.api}/dossier/me`);
  }

  // 2️⃣ get personal data
  getPersonal(code: string) {
    return this.http.get(`${this.api}/personal/${code}`);
  }

  // 3️⃣ save personal data
  savePersonal(code: string, data: any) {
    return this.http.post(`${this.api}/personal/${code}`, data);
  }
  getVitales() {
  return this.http.get(`${this.api}/dossier/me`);
}

addVitale(code: string, data: any) {
  return this.http.post(`${this.api}/vital/${code}`, data);
}
addConsultation(code: string, data: any) {
  return this.http.post(`${this.api}/consultation/${code}`, data);
}
addExamen(code: string, formData: FormData) {
  return this.http.post(`${this.api}/examen/${code}`, formData);
}
getDossierByCode(code: string) {
  return this.http.get(`http://localhost:8080/api/dossier/full/${code}`);
}
}