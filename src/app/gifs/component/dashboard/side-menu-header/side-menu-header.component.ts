import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SideMenuLogoComponent } from "../side-menu-logo/side-menu-logo.component";
import { SideMenuProfileComponent } from "../side-menu-profile/side-menu-profile.component";

@Component({
  selector: 'app-side-menu-header',
  imports: [SideMenuLogoComponent, SideMenuProfileComponent],
  templateUrl: './side-menu-header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SideMenuHeaderComponent { }
