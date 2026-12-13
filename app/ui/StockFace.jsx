import dynamic from "next/dynamic";
import CountUp from "react-countup";
import { ArrowDown, ArrowUp, Info, ExternalLink } from "lucide-react";
import CompanyLogo from "./CompanyLogo";
import GamePanel from "./GamePanel";
import styles from "./arena.module.css";

const StockTrendChart = dynamic(() => import("./StockTrendChart"));

export function stockView(company, indian) {
  if (!indian) return {
    ...company, name: company.companyName, ticker: company.symbol, currency: "$",
  };
  const { symbol, regularMarketPrice, longName, currencySymbol, marketCap } = company.price;
  return {
    ...company.assetProfile,
    symbol, ticker: symbol.replace(/\.NS$/, ""), name: longName,
    price: regularMarketPrice, currency: currencySymbol || "₹", mktCap: marketCap,
    brands: company.popularBrand, indian: true,
  };
}

function CompanyDetails({ stock, revealed }) {
  const { industry, sector, mktCap, website, ticker } = stock;
  return (
    <GamePanel title={stock.name} label={`About ${ticker}`} trigger={<Info size={18} />} className={styles.info}>
      <p className={styles.hint}>{stock.indian ? "NSE" : "NASDAQ"} · {ticker}</p>
      <dl className={styles.details}>
        {industry && industry !== "N/A" && <div><dt>Industry</dt><dd>{industry}</dd></div>}
        {sector && sector !== "N/A" && <div><dt>Sector</dt><dd>{sector}</dd></div>}
        {mktCap > 0 && <div><dt>Market cap</dt><dd>{stock.currency}{new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(mktCap)}</dd></div>}
      </dl>
      {revealed && stock.indian && <div className={styles.chart}><StockTrendChart symbol={stock.symbol} /></div>}
      {website && <a className={styles.more} href={website} target="_blank" rel="noreferrer">Company website <ExternalLink size={14} /></a>}
    </GamePanel>
  );
}

function Price({ stock, animate }) {
  const [whole, fraction] = stock.price.toFixed(2).split(".");
  return (
    <div className={styles.price}>
      <span>Share price</span>
      <strong>
        {stock.currency}{animate ? <CountUp end={stock.price} duration={0.75} decimals={2} /> : <>{whole}<small>.{fraction}</small></>}
      </strong>
    </div>
  );
}

export default function StockFace({ stock, target = false, feedback, guess }) {
  const revealed = !target || Boolean(feedback);
  return (
    <article className={`${styles.face} ${target ? styles.target : styles.reference}`}
      data-result={target && feedback ? (feedback.correct ? "hit" : "miss") : undefined}>
      <div className={styles.faceTop}>
        <span className={styles.ticker}>{stock.ticker}</span>
        <CompanyDetails stock={stock} revealed={revealed} />
      </div>
      <div className={styles.identity}>
        <div className={styles.logo}>
          <CompanyLogo imageUrl={stock.image} companySymbol={stock.ticker} companyName={stock.name}
            imageClass={styles.logoImage} />
        </div>
        <h2>{stock.name}</h2>
        {stock.brands?.length > 0 && <p className={styles.brands}>{stock.brands.join(" · ")}</p>}
      </div>
      {revealed ? <Price stock={stock} animate={target} /> : (
        <div className={styles.choices}>
          <button className={styles.higher} aria-keyshortcuts="ArrowUp" onClick={() => guess(true)}>
            <ArrowUp strokeWidth={3} aria-hidden /> Higher
          </button>
          <button className={styles.lower} aria-keyshortcuts="ArrowDown" onClick={() => guess(false)}>
            <ArrowDown strokeWidth={3} aria-hidden /> Lower
          </button>
        </div>
      )}
    </article>
  );
}
