"use client";

import { FacebookIcon, FacebookShareButton, LinkedinIcon, LinkedinShareButton, RedditIcon, RedditShareButton, TelegramIcon, TelegramShareButton, TwitterShareButton, WhatsappIcon, WhatsappShareButton, XIcon } from "react-share";
import { SITE_NAME, TWITTER_SITE, siteUrl } from "@/utils/site";

const DEFAULT_URL = siteUrl("/game/nasdaq-price/easy");
const DEFAULT_TITLE = `Have fun with stocks—no risk involved! - ${SITE_NAME}`;

const ShareButtons = ({
  url = DEFAULT_URL,
  title = DEFAULT_TITLE,
  showXLabel = false,
}) => (
  <div className="flex flex-col gap-3 items-start">
    {showXLabel && (
      <TwitterShareButton
        url={url}
        hashtags={["NASDAQ", "ShareOff", "Investing", "Finance", "TriviaGame"]}
        related={[TWITTER_SITE]}
        title={title}
        openShareDialogOnClick
      >
        <span className="inline-flex items-center gap-2 rounded-xl bg-[#191a36] px-4 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#2a2b4a]">
          <XIcon size={18} round />
          Share on X
        </span>
      </TwitterShareButton>
    )}
    <div className="flex gap-2">
      <LinkedinShareButton
        url={url}
        title={title}
        summary={`Test your market knowledge with ${SITE_NAME}'s stock price game.`}
        source={SITE_NAME}
        openShareDialogOnClick
      >
        <LinkedinIcon className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg" />
      </LinkedinShareButton>

      <TwitterShareButton
        url={url}
        hashtags={["NASDAQ", "ShareOff", "Investing", "Finance", "TriviaGame"]}
        related={[TWITTER_SITE]}
        title={title}
        openShareDialogOnClick
        aria-label="Share on X"
      >
        <XIcon className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg" />
      </TwitterShareButton>

      <RedditShareButton url={url} title={title}>
        <RedditIcon className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg" />
      </RedditShareButton>

      <WhatsappShareButton url={url} title={title} openShareDialogOnClick>
        <WhatsappIcon className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg" />
      </WhatsappShareButton>

      <TelegramShareButton url={url} title={title} openShareDialogOnClick>
        <TelegramIcon className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg" />
      </TelegramShareButton>

      <FacebookShareButton
        openShareDialogOnClick
        url={url}
        title={title}
        hashtag="#NASDAQ #ShareOff #Investing #Finance #TriviaGame"
      >
        <FacebookIcon className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg" />
      </FacebookShareButton>
    </div>
  </div>
);

export default ShareButtons;
