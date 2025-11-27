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
    const isNSE1 = stock1.includes('.NS') || stock1.length > 4;
    const isNSE2 = stock2.includes('.NS') || stock2.length > 4;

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

    return new ImageResponse(
      (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            width: '100%',
            height: '100%',
            backgroundColor: '#0F172A',
            fontFamily: 'system-ui',
          }}
        >
          {/* Stock 1 Card */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 1,
              padding: '40px',
              backgroundColor: '#1E293B',
              color: '#F1F5F9',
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
              }}
            >
              {truncateName(stock1Info.name)}
            </h1>
            <p style={{ fontSize: '20px', margin: '5px 0', opacity: 0.8 }}>
              {stock1Info.symbol}
            </p>
            <p style={{ fontSize: '16px', margin: '5px 0', opacity: 0.7 }}>
              <em>Industry:</em> {stock1Info.industry}
            </p>
            <p style={{ fontSize: '16px', margin: '5px 0', opacity: 0.7 }}>
              <em>Sector:</em> {stock1Info.sector}
            </p>
            <h2
              style={{
                fontSize: '36px',
                fontWeight: 'bold',
                marginTop: '20px',
                color: '#60A5FA',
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
              backgroundColor: '#334155',
            }}
          >
            <div
              style={{
                fontSize: '48px',
                fontWeight: 'bold',
                color: '#FBBF24',
                textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              }}
            >
              VS
            </div>
          </div>

          {/* Stock 2 Card */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 1,
              padding: '40px',
              backgroundColor: '#1E293B',
              color: '#F1F5F9',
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
              }}
            >
              {truncateName(stock2Info.name)}
            </h1>
            <p style={{ fontSize: '20px', margin: '5px 0', opacity: 0.8 }}>
              {stock2Info.symbol}
            </p>
            <p style={{ fontSize: '16px', margin: '5px 0', opacity: 0.7 }}>
              <em>Industry:</em> {stock2Info.industry}
            </p>
            <p style={{ fontSize: '16px', margin: '5px 0', opacity: 0.7 }}>
              <em>Sector:</em> {stock2Info.sector}
            </p>
            <h2
              style={{
                fontSize: '36px',
                fontWeight: 'bold',
                marginTop: '20px',
                color: '#60A5FA',
              }}
            >
              {formatPrice(stock2Info.price, stock2Info.currency)}
            </h2>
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