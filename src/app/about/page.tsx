
import Navbar from '@/components/navbar'
import Image from 'next/image'

export default function About() {
  return (
    <>
      <Navbar />
      <main className="p-8 text-center">
        <h1 className="text-3xl font-bold mb-4">About This Property</h1>
        <Image
          src="/house.jfif"
          alt="House"
          width={500}
          height={300}
          className="mx-auto rounded mb-4"
        />
        <p>This house is built with care, equipped with modern design and eco-friendly materials.</p>
      </main>
    </>
  )
}
