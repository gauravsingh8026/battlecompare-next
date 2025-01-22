import { FacebookShareButton, TwitterShareButton, WhatsappShareButton } from 'react-share';

const ShareButtons = ({ url ="https://battlecompare.vercel.app/", title="Battle Compare" }) => (
    <div>
        <FacebookShareButton url={url} quote={title}>
            <button>Share on Facebook</button>
        </FacebookShareButton>
        <TwitterShareButton url={url} title={title}>
            <button>Share on Twitter</button>
        </TwitterShareButton>
        <WhatsappShareButton url={url} title={title}>
            <button>Share on WhatsApp</button>
        </WhatsappShareButton>
    </div>
);

export default ShareButtons;
