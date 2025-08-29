
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import ImageSection from '@/components/ImageSection';
import DescriptionSection from '@/components/DescriptionSection';

interface Product {
  title: string;
  description: string;
  images: string[];
  created_at: string;
  category: string;
  price: number;
  slug: string;
  id: number;
}

interface ProductPageProps {
  params: {
    slug: string;
  };
}

const ProductPage: React.FC<ProductPageProps> = ({ params }) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [quantity, setQuantity] = useState<number>(1);
  const [adding, setAdding] = useState<boolean>(false);
  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchProductDetail = async () => {
      try {
        const res = await fetch(`/api/get-product-by-slug/${params.slug}`);
        if (res.ok) {
          const data = await res.json();
          setProduct(data);
        } else {
          throw new Error('Product not found');
        }
      } catch (error) {
        console.error('Error fetching product detail:', error);
      } finally {
        setLoading(false);
      }
    };
    if (params.slug) fetchProductDetail();
  }, [params.slug, router]);

  if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="spinner" aria-label="Loading..." /></div>;
  if (!product) return <p>Error loading product. Please try again later.</p>;

  const images = product.images.map(url => ({ original: url, thumbnail: url }));

  const handleBuy = async () => {
    if (!product) return;
    setAdding(true);
    setMessage(null);
    try {
      // TODO: Replace with real userId from auth context
      const userId = 1;
      const res = await fetch('/api/add-to-cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, productId: product.id, quantity }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Added to cart!');
      } else {
        setMessage(data.message || 'Error adding to cart');
      }
    } catch (e) {
      setMessage('Error adding to cart');
    } finally {
      setAdding(false);
    }
  };

  return (
    <section>
      <div className="max-w-full mx-auto shadow-lg">
        <ImageSection images={images} title={product.title} />
        <DescriptionSection description={product.description} />
      </div>
      <div className="mt-4">
        <h2 className="text-xl font-bold">Price: Rs. {product.price}</h2>
        <div className="text-gray-600">Category: {product.category}</div>
        <div className="text-gray-500 text-sm">Added: {new Date(product.created_at).toLocaleDateString()}</div>
        <div className="flex items-center gap-2 mt-4">
          <label htmlFor="quantity" className="font-medium">Quantity:</label>
          <input
            id="quantity"
            type="number"
            min={1}
            value={quantity}
            onChange={e => setQuantity(Number(e.target.value))}
            className="border rounded px-2 py-1 w-20"
          />
          <button
            onClick={handleBuy}
            disabled={adding}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {adding ? 'Adding...' : 'Buy'}
          </button>
        </div>
        {message && <div className="mt-2 text-green-600">{message}</div>}
      </div>
    </section>
  );
};

export default ProductPage;
