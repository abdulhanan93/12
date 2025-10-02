
import Navbar from '@/components/navbar'
import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="p-8 text-center">
        <h1 className="text-4xl font-bold mb-6">Beautiful House for Sale</h1>
        <p className="mb-6">Modern 2-bedroom,1-kitchen and 1-bathroom house in a peaceful neighborhood.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {['bedshed.jfif', 'ciandre.jfif', 'kitchen.jfif', 'bath.jfif'].map((img, i) => (
            <Image
              key={i}
              src={`/${img}`}
              alt={`House ${i + 1}`}
              width={300}
              height={150}
              className="w-full h-auto rounded shadow"
            />
          ))}
        </div>
        <Link href="/address">
          <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
            View Address
          </button>
        </Link>
      </main>
    </>
  )
}
