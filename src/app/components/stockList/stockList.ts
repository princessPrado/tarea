import { NgFor, NgIf } from "@angular/common";
import { ChangeDetectionStrategy,Component,input } from "@angular/core";
import { Stock } from "../../interfaces/stock.interface";

@Component({
    selector: 'stock-list',
    standalone : true,
    imports: [NgFor, NgIf],
    templateUrl: './stockList.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockList {
    stockList = input.required<Stock[]>();
}