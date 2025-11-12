import { effect, Injectable, signal } from '@angular/core';
import { Stock } from '../interfaces/stock.interface';

@Injectable({
  providedIn: 'root'
})
export class StockService {
  constructor() { }

  // stocklist = signal<Stock[]>([
  //   { id: 1, name: 'Laptop', cantidad: 5 },
  //   { id: 2, name: 'Escritorio', cantidad: 10 },
  //   { id: 3, name: 'Silla', cantidad: 30 },
  //   { id: 4, name: 'Tinta', cantidad: 2 },
  //   { id: 5, name: 'Boligrafos', cantidad: 200 }
  // ])

  stocklist = signal<Stock[]>(loadFromlocalStorage());

  saveStocksInLocalStorage = effect(() => {
    localStorage.setItem('stock', JSON.stringify(this.stocklist()));
  });

  addStock(stockItem: Stock){
    this.stocklist.update((list) => [...list, stockItem]);
  };
}

function loadFromlocalStorage() : Stock[]{
  const stock = localStorage.getItem('stock');
  const parsed = stock ? JSON.parse(stock) : [];
  // Migrar posibles entradas antiguas con "cuantity"
  return parsed.map((item: any) => ({
    ...item,
    cantidad: item?.cantidad ?? item?.cuantity ?? 0
  }));
}