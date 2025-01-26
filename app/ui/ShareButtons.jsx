import { FacebookIcon, FacebookShareButton, LinkedinIcon, LinkedinShareButton, RedditIcon, RedditShareButton, TelegramIcon, TelegramShareButton, TwitterShareButton, WhatsappIcon, WhatsappShareButton, XIcon } from 'react-share';

const ShareButtons = ({ url = "https://battlecompare.vercel.app/game/nasdaq-price/easy", title ="Have fun with stocks—no risk involved! - Battle Compare" }) => (
    <div className='flex gap-2'>
        {/* LinkedIN */}
        <LinkedinShareButton url={url} title={title} summary={`🚀 Test Your Market Knowledge with BattleCompare's NASDAQ Stock Game! 📈
`} source='Battle Compare' openShareDialogOnClick={true}>
            <LinkedinIcon className='w-12 h-12 sm:w-16 sm:h-16 rounded-lg'  />
        </LinkedinShareButton>

            {/* Twitter */}
        <TwitterShareButton url={url} hashtags={['NASDAQ','BattleCompare', 'Investing', 'Finance', 'TriviaGame']} related={['@ICoderGaurav']} title={title} openShareDialogOnClick={true}>
            <XIcon  className='w-12 h-12 sm:w-16 sm:h-16 rounded-lg' />
        </TwitterShareButton>


            {/* Reddit */}
        <RedditShareButton url={url} title={title}>
            <RedditIcon className='w-12 h-12 sm:w-16 sm:h-16 rounded-lg'  />
        </RedditShareButton>

            {/* Whatsapp */}
        <WhatsappShareButton url={url} title={title} openShareDialogOnClick={true}>
            <WhatsappIcon  className='w-12 h-12 sm:w-16 sm:h-16 rounded-lg' />
        </WhatsappShareButton>

            {/* Telegram */}
        <TelegramShareButton url={url} title={title} openShareDialogOnClick={true}>
            <TelegramIcon  className='w-12 h-12 sm:w-16 sm:h-16 rounded-lg' />
        </TelegramShareButton>

            {/* Facebook */}
        <FacebookShareButton openShareDialogOnClick={true} url={url} title={title} hashtag='#NASDAQ #BattleCompare #Investing #Finance #TriviaGame'>
            <FacebookIcon  className='w-12 h-12 sm:w-16 sm:h-16 rounded-lg'  />
        </FacebookShareButton>
    </div>
);

export default ShareButtons;
