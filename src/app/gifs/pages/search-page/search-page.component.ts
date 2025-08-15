import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { GifListComponent } from "../../component/gif-list/gif-list.component";
import { GifsService } from '../../service/gifs.service';
import { gif } from '../../interface/gif.interface';

@Component({
  selector: 'app-search-page',
  imports: [GifListComponent],
  templateUrl: './search-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class SearchPageComponent {
  private gifsService =inject(GifsService)
  requestedGifs = signal<gif[]>([])
  onSearch(query:string){
    
    this.gifsService.loadGifsByQuery(query).subscribe((resp)=>{
       this.requestedGifs.set(resp)     
    })
    
  }
 }
