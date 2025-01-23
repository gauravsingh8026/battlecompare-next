import { Gif } from '@giphy/react-components'
import { GiphyFetch } from '@giphy/js-fetch-api'
import { useEffect, useState } from 'react'
const gf = new GiphyFetch(process.env.NEXT_PUBLIC_GIPHY_KEY)

const GiphyGif = () => {
    const [gifData, setGifData] = useState(null);
    useEffect(() => { 
        const fetchGif = async () => {
            const { data } = await gf.random({ tag: 'loser,fail', type: 'gifs' })
            console.log(data);
            setGifData(data);
        }
        return ()=>{fetchGif()}
    }, [])
    
    return (gifData ? (<Gif gif={gifData} width={300}/>) : <p>Loading</p>)
}
export default GiphyGif;