import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';

export async function GET() {
    return new ImageResponse(
        (
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'row',
                    width: '1200px',
                    height: '630px',
                    backgroundColor: '#2b6cb0',
                    color: '#fff',
                    fontFamily: 'sans-serif',
                }}
            >
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyItems: 'center', flex: 1, padding: '40px', backgroundColor: '#1F2937' }}>
                    <img src="https://battlecompare-stock-symbols.s3.amazonaws.com/WHIRLPOOL.NS.png" alt="Mahindra Finance" style={{ width: '100px' }} />
                    <h1 style={{ fontSize: '24px', textAlign:'center', margin: '20px 0' }}>Mahindra & Mahindra Financial Services Limited</h1>
                    <p style={{marginBottom:'0px'}}><em style={{fontStyle:'italic'}}>industry</em>: Credit Services</p>
                    <p style={{marginBottom:'0px'}}><em>Sector</em>: Financial Services</p>
                    <p style={{marginBottom:'0px'}}><em>Market</em> Cap: 335B</p>
                    <h2 style={{ marginTop: '20px', fontSize: '28px' }}><em>Price</em>: 271.25 INR</h2>
                </div>

                <div style={{ display: "flex", flexDirection: 'column', alignItems: 'center', justifyItems: 'center', flex: 1, padding: '40px', backgroundColor: '#371F37' }}>
                    <img src="https://battlecompare-stock-symbols.s3.amazonaws.com/WHIRLPOOL.NS.png" alt="Whirlpool" style={{ width: '100px' }} />
                    <h1 style={{ fontSize: '24px', textAlign: 'center', margin: '20px 0' }}>Whirlpool of India Limited</h1>
                    <p style={{marginBottom:'0px'}}><em>Industry</em>: Furnishings, Fixtures & Appliances</p>
                    <p style={{marginBottom:'0px'}}><em>Sector</em>: Consumer Cyclical</p>
                    <p style={{marginBottom:'0px'}}><em>Market</em> Cap: 127B</p>
                    <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
                        <button style={{ padding: '10px 20px', backgroundColor: '#2b6cb0', borderRadius: '5px' }}>Higher</button>
                        <button style={{ padding: '10px 20px', backgroundColor: '#c53030', borderRadius: '5px' }}>Lower</button>
                    </div>
                </div>
            </div>
        ),
        {
            width: 1200,
            height: 630,
        }
    );
}
