import { ImageResponse } from 'next/og';
import { getNasdaqStockData, getNseStockData } from '@/services/yahoo.service';

export const runtime = 'nodejs';
export const size = {
  width: 1200,
  height: 630,
};

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const stock1 = searchParams.get('stock1');
    const stock2 = searchParams.get('stock2');

    // If no stocks provided, return default image
    if (!stock1 || !stock2) {
      return new ImageResponse(
        (
          <div
            style={{
              fontSize: 60,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontFamily: 'system-ui',
            }}
          >
            BattleCompare - Stock Price Game
          </div>
        ),
        { ...size }
      );
    }

    // Determine exchange type and fetch stock data
    const gamePath = searchParams.get('gamePath');
    const isNSE1 = gamePath ? gamePath === 'indian-stocks' : stock1.includes('.NS') || stock1.length > 4;
    const isNSE2 = gamePath ? gamePath === 'indian-stocks' : stock2.includes('.NS') || stock2.length > 4;

    let stock1Data, stock2Data;

    try {
      // Fetch stock data directly from services
      [stock1Data, stock2Data] = await Promise.all([
        isNSE1 ? getNseStockData(stock1) : getNasdaqStockData(stock1),
        isNSE2 ? getNseStockData(stock2) : getNasdaqStockData(stock2),
      ]);
    } catch (error) {
      console.error('Error fetching stock data:', error);
      // Return error image
      return new ImageResponse(
        (
          <div
            style={{
              fontSize: 40,
              background: '#1F2937',
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontFamily: 'system-ui',
            }}
          >
            Error loading stock data
          </div>
        ),
        { ...size }
      );
    }

    // Extract data based on structure (NASDAQ is flat, NSE is nested)
    const getStockInfo = (data, isNSE) => {
      if (isNSE) {
        return {
          name: data.price?.longName || data.price?.shortName || 'N/A',
          symbol: data.price?.symbol || 'N/A',
          price: data.price?.regularMarketPrice || 0,
          currency: data.price?.currencySymbol || '₹',
          industry: data.assetProfile?.industry || 'N/A',
          sector: data.assetProfile?.sector || 'N/A',
          logo: data.assetProfile?.image || '',
        };
      } else {
        return {
          name: data.companyName || 'N/A',
          symbol: data.symbol || 'N/A',
          price: data.price || 0,
          currency: '$',
          industry: data.industry || 'N/A',
          sector: data.sector || 'N/A',
          logo: data.image || '',
        };
      }
    };

    const stock1Info = getStockInfo(stock1Data, isNSE1);
    const stock2Info = getStockInfo(stock2Data, isNSE2);

    // Format price
    const formatPrice = (price, currency) => {
      if (!price || price === 0) return 'N/A';
      return `${currency}${price.toFixed(2)}`;
    };

    // Truncate long names
    const truncateName = (name, maxLength = 30) => {
      if (name.length <= maxLength) return name;
      return name.substring(0, maxLength - 3) + '...';
    };

    // Theme colors from globals.css (dark-dark theme)
    const theme = {
      background: '#111827', // --background
      primaryContent: '#1f2937', // --primary-content (known card)
      secondaryContent: '#371f37', // --secondary-content (unknown card)
      foreground: '#ededed', // --foreground
      primaryText: '#ffffff', // --primary-text
      secondaryText: '#76C7C0', // --secondary-text
      secondary: '#76C7C0', // --secondary (for VS and price)
    };

    return new ImageResponse(
      (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            width: '100%',
            height: '100%',
            backgroundColor: theme.background,
            fontFamily: 'system-ui',
          }}
        >
          {/* Stock 1 Card (Known - shows price) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 1,
              padding: '40px',
              backgroundColor: theme.primaryContent,
              color: theme.primaryText,
            }}
          >
            {stock1Info.logo && (
              <img
                src={stock1Info.logo}
                alt={stock1Info.name}
                style={{
                  width: '120px',
                  height: '120px',
                  objectFit: 'contain',
                  marginBottom: '20px',
                }}
              />
            )}
            <h1
              style={{
                fontSize: '32px',
                fontWeight: 'bold',
                textAlign: 'center',
                margin: '10px 0',
                maxWidth: '100%',
                color: theme.primaryText,
              }}
            >
              {truncateName(stock1Info.name)}
            </h1>
            <p style={{ fontSize: '20px', margin: '5px 0', opacity: 0.9, color: '#ffffff' }}>
              {stock1Info.symbol}
            </p>
            <p style={{ fontSize: '16px', margin: '5px 0', opacity: 0.8, color: '#ffffff' }}>
              <em>Industry:</em> {stock1Info.industry}
            </p>
            <p style={{ fontSize: '16px', margin: '5px 0', opacity: 0.8, color: '#ffffff' }}>
              <em>Sector:</em> {stock1Info.sector}
            </p>
            <h2
              style={{
                fontSize: '36px',
                fontWeight: 'bold',
                marginTop: '20px',
                color: '#ffffff',
              }}
            >
              {formatPrice(stock1Info.price, stock1Info.currency)}
            </h2>
          </div>

          {/* VS Divider */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '120px',
              backgroundColor: theme.background,
              position: 'relative',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                backgroundColor: theme.secondaryContent,
                border: '4px solid #ffffff',
                boxShadow: '0 4px 12px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.1)',
              }}
            >
              <div
                style={{
                  fontSize: '42px',
                  fontWeight: '900',
                  color: '#ffffff',
                  textShadow: '2px 2px 8px rgba(0,0,0,0.5), 0 0 20px rgba(118,199,192,0.3)',
                  letterSpacing: '2px',
                }}
              >
                VS
              </div>
            </div>
          </div>

          {/* Stock 2 Card (Unknown - price hidden) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 1,
              padding: '40px',
              backgroundColor: theme.secondaryContent,
              color: theme.primaryText,
            }}
          >
            {stock2Info.logo && (
              <img
                src={stock2Info.logo}
                alt={stock2Info.name}
                style={{
                  width: '120px',
                  height: '120px',
                  objectFit: 'contain',
                  marginBottom: '20px',
                }}
              />
            )}
            <h1
              style={{
                fontSize: '32px',
                fontWeight: 'bold',
                textAlign: 'center',
                margin: '10px 0',
                maxWidth: '100%',
                color: theme.primaryText,
              }}
            >
              {truncateName(stock2Info.name)}
            </h1>
            <p style={{ fontSize: '20px', margin: '5px 0', opacity: 0.9, color: '#ffffff' }}>
              {stock2Info.symbol}
            </p>
            <p style={{ fontSize: '16px', margin: '5px 0', opacity: 0.8, color: '#ffffff' }}>
              <em>Industry:</em> {stock2Info.industry}
            </p>
            <p style={{ fontSize: '16px', margin: '5px 0', opacity: 0.8, color: '#ffffff' }}>
              <em>Sector:</em> {stock2Info.sector}
            </p>
            {/* Price is hidden for the second card */}
            <div
              style={{
                fontSize: '36px',
                fontWeight: 'bold',
                marginTop: '20px',
                color: '#ffffff',
                opacity: 0.6,
                padding: '10px 40px',
                borderRadius: '8px',
                border: '2px dashed #ffffff',
              }}
            >
              ???
            </div>
          </div>
        </div>
      ),
      { ...size }
    );
  } catch (error) {
    console.error('Error generating OG image:', error);
    return new ImageResponse(
      (
        <div
          style={{
            fontSize: 40,
            background: '#1F2937',
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontFamily: 'system-ui',
          }}
        >
          Error generating image
        </div>
      ),
      { ...size }
    );
  }
}