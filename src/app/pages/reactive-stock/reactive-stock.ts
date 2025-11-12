import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { StockReactiveForm } from "../../components/stockReactiveForm/stockReactiveForm";
import { StockList } from "../../components/stockList/stockList";
import { StockService } from '../../services/stockService';

@Component({
    selector: 'app-reactive-stock',
    standalone: true,
    imports: [StockReactiveForm, StockList],
    templateUrl: './reactive-stock.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ReactiveStock {
    public stockService = inject(StockService);

    get totalQuantity(): number {
        return this.stockService.stocklist().reduce((acc, stock) => acc + stock.cantidad, 0);
    }

    get lowStockCount(): number {
        return this.stockService.stocklist().filter(stock => stock.cantidad < 10).length;
    }
}