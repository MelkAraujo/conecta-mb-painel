import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Ajuste o caminho se a sua rota de login do backend for diferente
  private apiUrl = 'http://localhost:3000/api/auth/login'; 

  constructor(private http: HttpClient) {}

  login(email: string, senha: string): Observable<any> {
    return this.http.post(this.apiUrl, { email, senha }).pipe(
      tap((resposta: any) => {
        // Se o Node responder com sucesso, guardamos o Token no cofre do navegador!
        if (resposta.token) {
          localStorage.setItem('token', resposta.token);
        }
      })
    );
  }
}