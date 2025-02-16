import { ImageResponse } from 'next/og'
import { Roboto  } from 'next/font/google'
export const runtime = 'edge'
export const size = {
  width: 1200,
  height: 630,
}
 const interSemiBold = Roboto ({
  weight: '400',
  subsets: ['latin'],
})
export async function GET() {
//     const interSemiBold = await readFile(
//     join(process.cwd(), 'assets/Inter-SemiBold.ttf')
//   )
  
  return new ImageResponse(
    (
      // ImageResponse JSX element
      <div
        style={{
          fontSize: 128,
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        About Acme
      </div>
    ),
    // ImageResponse options
    {
      // For convenience, we can re-use the exported opengraph-image
      // size config to also set the ImageResponse's width and height.
      ...size,
    //   fonts: [
    //     {
    //       name: 'Inter',
    //       data: interSemiBold,
    //       style: 'normal',
    //       weight: 400,
    //     },
    //   ],
    }
  )
}