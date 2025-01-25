import { Gif } from '@giphy/react-components'
import { GiphyFetch } from '@giphy/js-fetch-api'

const gf = new GiphyFetch(process.env.NEXT_PUBLIC_GIPHY_KEY)
// Overlay component gets GifOverlayProps
const Overlay = ({ gif, isHovered }) => {
    return <div className="overlay"></div>
}

const GiphyGifSSR = async ({ gifTag = 'loser, fail, oops, try again'}) => {
   
    const { data } = await gf.random({ tag: gifTag, type: 'gifs' })
    return <Gif gif={data} width={250} />;
}
export default GiphyGifSSR;