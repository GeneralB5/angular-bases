import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { gif } from 'src/app/gifs/interface/gif.interface';

@Component({
  selector: 'app-gif-list-item',
  imports: [],
  templateUrl: './gif-list-item.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GifListItemComponent { 
  gifReq = input.required<gif>()
}
