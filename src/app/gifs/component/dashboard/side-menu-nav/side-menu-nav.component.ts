import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { GifsService } from 'src/app/gifs/service/gifs.service';

interface NavOptions {
  icon:string;
  label:string;
  subLable:string;
  route:string;
}

@Component({
  selector: 'app-side-menu-nav',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './side-menu-nav.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SideMenuNavComponent { 
gifService = inject(GifsService)

navOptions: NavOptions[]= [
  {
    icon: "fa-solid fa-chart-line",
    label: "trending",
    subLable:"Gifs populares",
    route:"/dashboard/trending"
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    label: "Buscador",
    subLable:"Buscar gifs",
    route:"/dashboard/search"
  }
]

}
