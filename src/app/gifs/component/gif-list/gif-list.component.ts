import { ChangeDetectionStrategy, Component,input  } from '@angular/core';
import { GifListItemComponent } from './gif-list-item/gif-list-item.component';
import { gif } from '../../interface/gif.interface';

@Component({
  selector: 'app-gif-list',
  imports: [GifListItemComponent],
  templateUrl: './gif-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GifListComponent {
  gifsArrayReq = input.required<gif[]>();
 }
