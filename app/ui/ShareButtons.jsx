import { FacebookIcon, FacebookShareButton, TwitterIcon, TwitterShareButton, WhatsappIcon, WhatsappShareButton } from 'react-share';

const ShareButtons = ({ url ="https://battlecompare.vercel.app/", title="Battle Compare" }) => (
    <div className='flex gap-2'>
        <FacebookShareButton url={url} quote={title}>
            <FacebookIcon />
        </FacebookShareButton>
        <TwitterShareButton url={url} title={title}>
            <TwitterIcon/>
        </TwitterShareButton>
        <WhatsappShareButton url={url} title={title}>
            <WhatsappIcon/>
        </WhatsappShareButton>
    </div>
);

export default ShareButtons;
