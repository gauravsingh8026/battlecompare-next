'use client';
import { Gif } from '@giphy/react-components';
import { GiphyFetch } from '@giphy/js-fetch-api';
import { useEffect, useState } from 'react';
import Image from 'next/image';

const gf = new GiphyFetch(process.env.NEXT_PUBLIC_GIPHY_KEY);

// Overlay component gets GifOverlayProps
const Overlay = ({ gif, isHovered }) => {
    return <div className="overlay">Score</div>;
};

const getTagByScore = (score) => {
    if (score >= 0 && score <= 5) {
        return 'poor, fail, try harder, oops';
    } else if (score >= 6 && score <= 12) {
        return 'good, well done, nice';
    } else if (score >= 13 && score <= 20) {
        return 'better, impressive, awesome';
    } else if (score > 20) {
        return 'best, excellent, top-notch, legendary';
    }
    return 'neutral'; // Default tag if no score matches
};

const GiphyGif = ({ score = 0 }) => {
    const [gifData, setGifData] = useState(null);
    const gifTag = getTagByScore(score);

    useEffect(() => {
        const fetchGif = async () => {
            const { data } = await gf.random({ tag: gifTag, type: 'gifs' });
            console.log(data);
            setGifData(data);
        };
        fetchGif();
    }, [gifTag]);

    return gifData ? (
            // <div className='max-w-[250px] max-h-[250px] w-auto h-auto overflow-hidden'>
            //     <Image
            //             src={`https://media0.giphy.com/media/${gifData.id}/giphy.gif`}
            //         alt={gifData.title}
            //         width={250}
            //         height={250}
            //         className="w-full h-full object-contain"
            //     />
            // </div>
        <Gif gif={gifData} width={250} overlay={Overlay} noLink />
    ) : (
        <p>Loading</p>
    );
};

export const GiphyText = ({ score = 0 }) => {
    const [gifData, setGifData] = useState(null);
    

    useEffect(() => {
        const fetchGif = async () => {
            const { data } = await gf.animate(score, { limit: 2 });
            console.log(data);
            setGifData(data);
        };
        fetchGif();
    }, [score]);

    return gifData ? (
        <Gif gif={gifData[1]}  width={200} backgroundColor='transparent' noLink/>
    ) : (
            <span>{ score}</span>
    );
};

export default GiphyGif;
