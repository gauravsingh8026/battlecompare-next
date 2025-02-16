import { ImageResponse } from 'next/og'

export const alt = 'About Acme'
export const size = {
  width: 1200,
  height: 630,
}
 
export const contentType = 'image/png'
 
// Image generation
export default async function Image() {
  // Font loading, process.cwd() is Next.js project directory

  return new ImageResponse(
    (
      // ImageResponse JSX element
      <img 
        src="/api/og" 
        alt="Dynamically Generated Image" 
        className="max-w-full h-auto border-2 border-gray-300"
      />
    )
  )
}