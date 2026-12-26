import { ImageResponse } from 'next/og'

export const runtime = 'nodejs'

export async function GET() {
    try {
        const interFont = await fetch(
            'https://fonts.cdnfonts.com/s/19795/Inter-Regular.ttf'
        ).then((res) => res.arrayBuffer())

        const notoSansFont = await fetch(
            'https://fonts.cdnfonts.com/s/14884/NotoSans-Regular.ttf'
        ).then((res) => res.arrayBuffer())

        return new ImageResponse(
            (
                <div
                    style={{
                        height: '100%',
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        background: 'linear-gradient(to right, #1a2332, #2d1f3d)',
                        fontFamily: 'Inter, Noto Sans'
                    }}
                >
                    {/* Left Card */}
                    <div style={{ display:'flex', flexDirection:'column',flex: 1, padding: '40px', color: 'white' }}>
                        <img
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-T0ekv8BPswaTGYvhWF1M8NVp5mevzG.png"
                            width="80"
                            height="80"
                            style={{ background: 'yellow', padding: '10px' }}
                        />
                        <h2 style={{ fontSize: '24px', marginTop: '20px', marginBottom: '10px' }}>
                            Mahindra & Mahindra Financial Services Limited
                        </h2>
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                            <span style={{
                                background: '#2d9b83',
                                padding: '4px 12px',
                                borderRadius: '4px',
                                fontSize: '14px'
                            }}>
                                Mahindra Finance
                            </span>
                        </div>
                        <div style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '4px' }}>
                            industry : Credit Services
                        </div>
                        <div style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '4px' }}>
                            sector : Financial Services
                        </div>
                        <div style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '20px' }}>
                            market cap : 335B
                        </div>
                        <div style={{ fontSize: '32px', fontWeight: 'bold' }}>
                            Price: 271.25
                        </div>
                    </div>

                    {/* Center VS Badge */}
                    <div
                        style={{
                            width: '80px',
                            height: '80px',
                            background: '#2d1f3d',
                            borderRadius: '40px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontSize: '24px',
                            fontWeight: 'bold',
                            zIndex: 10
                        }}
                    >
                        VS
                    </div>

                    {/* Right Card */}
                    <div style={{display:'flex', flexDirection:'column', flex: 1, padding: '40px', color: 'white' }}>
                        <img
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-T0ekv8BPswaTGYvhWF1M8NVp5mevzG.png"
                            width="80"
                            height="80"
                            style={{ background: 'white', padding: '10px' }}
                        />
                        <h2 style={{ fontSize: '24px', marginTop: '20px', marginBottom: '10px' }}>
                            Whirlpool of India Limited
                        </h2>
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                            <span style={{
                                background: '#2d9b83',
                                padding: '4px 12px',
                                borderRadius: '4px',
                                fontSize: '14px'
                            }}>
                                Whirlpool
                            </span>
                            <span style={{
                                background: '#2d9b83',
                                padding: '4px 12px',
                                borderRadius: '4px',
                                fontSize: '14px'
                            }}>
                                KitchenAid
                            </span>
                        </div>
                        <div style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '4px' }}>
                            industry : Furnishings, Fixtures & Appliances
                        </div>
                        <div style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '4px' }}>
                            sector : Consumer Cyclical
                        </div>
                        <div style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '20px' }}>
                            market cap : 127B
                        </div>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <span style={{
                                background: '#1e293b',
                                padding: '8px 16px',
                                borderRadius: '4px',
                                fontSize: '14px',
                                border: '1px solid #2d9b83'
                            }}>
                                Higher
                            </span>
                            <span style={{
                                background: '#1e293b',
                                padding: '8px 16px',
                                borderRadius: '4px',
                                fontSize: '14px',
                                border: '1px solid #2d9b83'
                            }}>
                                Lower
                            </span>
                        </div>
                    </div>
                </div>
            ),
            {
                width: 1200,
                height: 630,
                // fonts: [
                //     {
                //         name: 'Inter',
                //         data: interFont,
                //         style: 'normal',
                //         weight: 400
                //     },
                //     {
                //         name: 'Noto Sans',
                //         data: notoSansFont,
                //         style: 'normal',
                //         weight: 400
                //     }
                // ]
            }
        )
    } catch (e) {
        console.error(e);
        return new Response(`Failed to generate image: ${e.message}`, {
            status: 500
        })
    }
}