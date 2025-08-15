import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { GifsService } from '../../service/gifs.service';
import { GifListComponent } from '../../component/gif-list/gif-list.component';

@Component({
  selector: 'app-trending-page',
  imports: [GifListComponent],
  templateUrl: './trending-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TrendingPageComponent { 
  gifService = inject(GifsService)
}
