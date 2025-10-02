import Navbar from "@/components/navbar";


export default function Address() {
  return (
    <>
      <Navbar />
      <main className="p-8 max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Full Address</h1>
        <p className="mb-4 font-medium">
          123 Dreamland Avenue, Peaceful Heights, Sunset City, ZIP 45678
        </p>
        <h2 className="text-2xl font-semibold mb-2">House Features</h2>
        <ul className="list-disc list-inside mb-4 text-left">
          <li>2 Spacious Bedrooms</li>
          <li>1 Modern Bathrooms</li>
          <li>Large Kitchen with Island</li>
          <li>Beautiful Backyard</li>
          <li>2-Car Garage</li>
          <li>Solar Panels Installed</li>
        </ul>
        <h2 className="text-2xl font-semibold mb-2">Why This House?</h2>
        <p className="mb-4">
          This house is perfect for families looking for comfort, space, and style. Located in a quiet
          area, it’s close to schools, parks, and shopping centers.
        </p>
        <h2 className="text-2xl font-semibold mb-2">Have Questions?</h2>
        <p>
          Feel free to <a href="/contact" className="text-blue-600 underline">contact us</a> for a tour or more info.
        </p>
      </main>
    </>
  )
}
