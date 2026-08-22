import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="font-playfair text-6xl md:text-8xl font-bold gradient-text mb-6">
          404
        </h1>
        <h2 className="font-playfair text-2xl md:text-3xl text-white mb-4">
          Page Not Found
        </h2>
        <p className="text-text-secondary text-lg mb-8 max-w-md mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link href="/" className="btn-primary text-lg px-8 py-4">
          Return Home
        </Link>
      </div>
    </section>
  )
}
