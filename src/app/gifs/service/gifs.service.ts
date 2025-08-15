import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '@environments/environment';
import type { Giphy} from '../interface/giphy.interface';
import { gif } from '../interface/gif.interface';
import { map, tap} from 'rxjs';
import gifsMapper from '../mapper/gif.mapper';
import localStorageService from './localStorage.service';



@Injectable({
  providedIn: 'root'
})
export class GifsService {
  private http = inject(HttpClient);
  private apiuUrl:string = environment.giphy_url+"/gifs"
  private LSservice = inject(localStorageService)
  
  trendingGifs = signal<gif[]>([])
  trendingGifLoading = signal<boolean>(true)
  
  searchGifs = signal<gif[]>([])
  searchGifLoading = signal<boolean>(true)

  searchHistory = signal<Record<string,gif[]>>( this.LSservice.gifsLoaded() ?? {})
  searchHistoryKey = computed(()=>
    Object.keys(this.searchHistory())
  )


  constructor() { 
    this.loadTrendingGifs();
    console.log("servicio creado")
  }
  
  loadGifsByQuery(query:string){
   return this.http.get<Giphy>(this.apiuUrl+"/search",{
      params:{
        api_key:environment.Gif_API_Key,
        limit:"25",        
        q:query
      }
    }).pipe(
      map(({ data }) => data),//se puede hacer todo en el primero,solo para probar
      map(( items ) => gifsMapper.mapGiphyItemsToGifArray(items)),
      tap((items)=>{
        this.searchHistory.update( history => ({...history,[query.toLowerCase()]:items}))
        this.LSservice.onGifAdded(query.toLowerCase(),items)
      })
    )
  }

  loadTrendingGifs(){
    this.http.get<Giphy>(this.apiuUrl+"/trending",{
      params:{
        api_key:environment.Gif_API_Key,
        offset:"0",
        limit:"25",
        rating:"g"
      }
    }).subscribe((resp) => {
      const gifs = gifsMapper.mapGiphyItemsToGifArray(resp.data)
      
      this.trendingGifs.set(gifs)
      this.trendingGifLoading.set(false)
      
    })
  }

  getHistoryGifs(query:string): gif[] | []{
      return this.searchHistory()[query] ?? []
  }
}
