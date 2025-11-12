import { ChangeDetectionStrategy, Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [RouterLink],
    templateUrl: './home.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Home{

}