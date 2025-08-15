import { ChangeDetectionStrategy, Component } from '@angular/core';
import { environment } from '@environments/environment.development';

@Component({
  selector: 'app-side-menu-logo',
  imports: [],
  templateUrl: './side-menu-logo.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SideMenuLogoComponent { 
  envs = environment
}
