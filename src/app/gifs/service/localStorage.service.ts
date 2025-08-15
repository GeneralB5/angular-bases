import { effect, Injectable, signal } from '@angular/core';
import { gif } from '../interface/gif.interface';

const loadFromLoSt = ():Record<string,gif[]>=>{
  const charts = localStorage.getItem("gifsByKeys")
  return charts? JSON.parse(charts):{}
}


@Injectable({ providedIn: 'root'})
export default class localStorageService {


  gifsLoaded = signal<Record<string,gif[]>>(loadFromLoSt());
  
  SaveToLoSt = effect(()=>{
    localStorage.setItem("gifsByKeys", JSON.stringify(this.gifsLoaded()))   
  })
  
  onGifAdded(key:string ,gifs:gif[]){
        this.gifsLoaded.update(crr => ({...crr, [key]:gifs}))
    }

}
