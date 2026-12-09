import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { productPageData, getProductPageData } from '../product-data'

const baseUrl = 'https://vareethco.com'

export function generateStaticParams() {
  return productPageData.map((p) => ({ slug: p.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const product = getProductPageData(slug)
  if (!product) return {}

  const url = `${baseUrl}/shop/${product.id}`

  return {
    title: product.seoTitle,
    description: product.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      title: product.seoTitle,
      description: product.seoDescription,
      url,
      images: [product.image],
    },
    twitter: {
      images: [product.image],
    },
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getProductPageData(slug)
  if (!product) notFound()

  const url = `${baseUrl}/shop/${product.id}`
  const lowPrice = Math.min(...product.variants.map((v) => v.price))
  const highPrice = Math.max(...product.variants.map((v) => v.price))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.seoDescription,
    image: `${baseUrl}${product.image}`,
    sku: product.id,
    brand: {
      '@type': 'Brand',
      name: 'Vareeth & Co.',
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'INR',
      lowPrice,
      highPrice,
      offerCount: product.variants.length,
      availability: 'https://schema.org/InStock',
      url,
    },
  }

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Shop', item: `${baseUrl}/shop` },
      { '@type': 'ListItem', position: 3, name: product.name, item: url },
    ],
  }

  return (
    <div style={{ minHeight: '100vh', background: '#2C1810', paddingTop: '2rem', paddingBottom: '4rem' }}>
      {/* eslint-disable-next-line @next/next/no-sync-scripts */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem clamp(1rem, 4vw, 2rem)' }}>
        <nav style={{ marginBottom: '1.5rem', fontSize: '0.85rem', color: '#A89080' }} aria-label="Breadcrumb">
          <Link href="/" style={{ color: '#A89080' }}>Home</Link>
          {' / '}
          <Link href="/shop" style={{ color: '#A89080' }}>Shop</Link>
          {' / '}
          <span style={{ color: '#D4AF37' }}>{product.name}</span>
        </nav>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 340px) 1fr', gap: '2rem', alignItems: 'start' }}>
          <img
            src={product.image}
            alt={`${product.name} — Vareeth & Co. premium Kerala spices`}
            style={{ width: '100%', borderRadius: 10, aspectRatio: '1', objectFit: 'cover', border: '1px solid rgba(212,175,55,0.15)' }}
          />

          <div>
            <h1 style={{ color: '#F5F1E8', fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 700, marginBottom: '0.4rem' }}>
              {product.h1}
            </h1>
            <p style={{ color: '#D4AF37', fontSize: '1.05rem', fontWeight: 600, marginBottom: '1rem' }}>
              {product.tagline}
            </p>
            <p style={{ color: '#A89080', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              {product.intro}
            </p>

            <ul style={{ color: '#F5F1E8', margin: '0 0 1.5rem', paddingLeft: '1.2rem', lineHeight: 1.8 }}>
              {product.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            <p style={{ color: '#A89080', marginBottom: '1.5rem' }}>
              <strong style={{ color: '#F5F1E8' }}>Pairs well with:</strong> {product.pairsWith}
            </p>

            <div style={{ background: '#4A3428', border: '1px solid rgba(212,175,55,0.15)', borderRadius: 10, padding: '1.25rem', marginBottom: '1.5rem' }}>
              <h2 style={{ color: '#F5F1E8', fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.75rem' }}>Available sizes</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {product.variants.map((v) => (
                  <div key={v.size} style={{ color: '#A89080', fontSize: '0.9rem' }}>
                    <span style={{ color: '#F5F1E8' }}>{v.size}</span> — ₹{v.price}
                    {v.mrp ? (
                      <>
                        {' '}
                        <span style={{ textDecoration: 'line-through' }}>₹{v.mrp}</span>
                      </>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>

            <Link
              href={`/shop?add=${product.id}`}
              style={{
                display: 'inline-block',
                padding: '0.85rem 2rem',
                minHeight: 48,
                background: '#D4AF37',
                color: '#2C1810',
                borderRadius: 8,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Buy {product.name}
            </Link>
          </div>
        </div>

        <div style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(212,175,55,0.15)' }}>
          <p style={{ color: '#A89080', fontSize: '0.9rem' }}>
            Every batch is stone-ground at the Vareeth &amp; Co. family mill in Angamaly, Kerala — read more{' '}
            <Link href="/about" style={{ color: '#D4AF37' }}>about our mill</Link> or{' '}
            <Link href="/shop" style={{ color: '#D4AF37' }}>see the full spice collection</Link>.
          </p>
        </div>
      </div>
    </div>
  )
}

