import { gif } from "../interface/gif.interface";
import { giphyItem } from "../interface/giphy.interface";
// mapper para convertir giphyItem o giphyItems a elementos gif
//utilizando funciones estaticas para no instanciar la clase
export default class gifsMapper {
    static mapGiphyItemToGif(giphyItem:giphyItem):gif{
        return{
            id:giphyItem.id,
            title:giphyItem.title,
            url:giphyItem.images.original.url
        }
    }

    static mapGiphyItemsToGifArray(items:giphyItem[]):gif[]{
        return items.map(this.mapGiphyItemToGif)
    }
}