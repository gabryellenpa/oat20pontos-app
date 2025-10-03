import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {
  constructor(private http: HttpClient) {}

  getRate(from: string, to: string): Observable<number> {
    const url = `https://api.exchangerate.host/latest?base=${from}&symbols=${to}`;
    return this.http.get<any>(url).pipe(
      map(resp => {
        if (resp && resp.rates && typeof resp.rates[to] === 'number') {
          return resp.rates[to];
        }
        throw new Error('Resposta inválida da API');
      })
    );
  }
}
