'use client';
import { Gif } from '@giphy/react-components'
import { GiphyFetch } from '@giphy/js-fetch-api'
import { useEffect, useState } from 'react'
const gf = new GiphyFetch(process.env.NEXT_PUBLIC_GIPHY_KEY)
// Overlay component gets GifOverlayProps
const Overlay = ({ gif, isHovered }) => {
    return <div className="overlay"></div>
}

const GiphyGif = ({ gifTag = 'loser, fail, oops, try again'}) => {
    const [gifData, setGifData] = useState(null);
    useEffect(() => { 
        const fetchGif = async () => {
            const { data } = await gf.random({ tag: gifTag, type: 'gifs' })
            console.log(data);
            setGifData(data);
        }
        // fetchGif();
        return ()=>{fetchGif()}
    }, [])
    
    return (gifData ? (<Gif gif={gifData}  width={250} overlay={Overlay}/>) : <p>Loading</p>)
}
export default GiphyGif;