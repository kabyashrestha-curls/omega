'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function AddProductPage() {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const router = useRouter();

  // Only allow admin (email === 'system@curllabs.com')
  if (!user || user.email !== 'system@curllabs.com') {
    return <div className="max-w-lg mx-auto p-8 text-red-600 font-bold">Access denied. Admins only.</div>;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/add-product', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, slug, price, category, image, description }),
    });
    if (res.ok) {
      router.push('/products');
    } else {
      alert('Failed to add product');
    }
  };

  return (
    <div className="max-w-lg mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Add Product</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="w-full border p-2" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
        <input className="w-full border p-2" placeholder="Slug" value={slug} onChange={e => setSlug(e.target.value)} required />
        <input className="w-full border p-2" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} required />
        <input className="w-full border p-2" placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} required />
        <input className="w-full border p-2" placeholder="Image URL" value={image} onChange={e => setImage(e.target.value)} required />
        <textarea className="w-full border p-2" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Add Product</button>
      </form>
    </div>
  );
}
