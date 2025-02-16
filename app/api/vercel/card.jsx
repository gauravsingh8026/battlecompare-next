export default function Card({ hiddenPrice=false}) {
    <div style={{ display: 'flex', flex: 1, padding: '40px', color: 'white' }}>
        <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-T0ekv8BPswaTGYvhWF1M8NVp5mevzG.png"
            width="80"
            height="80"
            style={{ background: 'yellow', padding: '10px' }}
        />
        <h2 style={{ fontSize: '24px', marginTop: '20px', marginBottom: '10px' }}>
            Mahindra & Mahindra Financial Services Limited
        </h2>
        <div style={{ display: 'flex',flexDirection:'column', gap: '8px', marginBottom: '8px' }}>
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
       {!hiddenPrice &&  <div style={{ fontSize: '32px', fontWeight: 'bold' }}>
            Price: 271.25
        </div>}
    </div>
}