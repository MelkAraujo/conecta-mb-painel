import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UnidadeService {
  // Ajuste a porta se o seu backend estiver em outra
  private apiUrl = 'http://localhost:3000/api/unidades'; 

  constructor(private http: HttpClient) {}

  buscarUnidades(): Observable<any> {
    // 1. Pega a chave que o Login guardou
    const token = localStorage.getItem('token');

    // 2. Coloca a chave no cabeçalho da requisição (padrão Bearer)
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    // 3. Bate na rota de busca do seu backend enviando o cabeçalho
    return this.http.get(`${this.apiUrl}/busca`, { headers });
  }
}