import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CurrencyService } from './currency.service';

@Component({
  standalone: true,
  selector: 'app-tab1',
  templateUrl: './tab1.page.html',
  styleUrls: ['./tab1.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule
  ]
})
export class Tab1Page {
  fromCurrency = 'USD';
  toCurrency = 'BRL';
  amount = 1;
  result?: number;
  rate?: number;
  loading = false;
  error?: string;

  constructor(private currencyService: CurrencyService) {}

  convertCurrency() {
    this.loading = true;
    this.error = undefined;
    this.result = undefined;

    this.currencyService.getRate(this.fromCurrency, this.toCurrency).subscribe({
      next: (rate: number) => {
        this.rate = rate;
        this.result = this.amount * rate;
        this.loading = false;
      },
      error: () => {
        this.error = 'Erro ao buscar taxa de câmbio';
        this.loading = false;
      }
    });
  }
}
