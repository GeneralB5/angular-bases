import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SideMenuNavComponent } from "../side-menu-nav/side-menu-nav.component";
import { SideMenuHeaderComponent } from "../side-menu-header/side-menu-header.component";

@Component({
  selector: 'app-side-menu',
  imports: [SideMenuNavComponent, SideMenuHeaderComponent],
  templateUrl: './side-menu.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SideMenuComponent { }
