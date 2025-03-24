"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import jwt from 'jsonwebtoken';
import Link from 'next/link';
import { FiEdit, FiEye, FiTrash, FiPlus, FiList } from 'react-icons/fi';
import Image from 'next/image';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface Property {
  id: number;
  title: string;
  description: string;
  images: string[];
  created_at: string;
  slug: string;
}

export default function ManageProperties() {
  const [user, setUser] = useState<{ userId: number; email: string } | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [deletePropertyId, setDeletePropertyId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const user = jwt.decode(token) as { userId: number; email: string };
      setUser(user);
      fetchProperties(user.userId, token);
    } else {
      router.push('/login');
    }
  }, [router]);

  const fetchProperties = async (userId: number, token: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/get-properties?userId=${userId}`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setProperties(data.sort((a: Property, b: Property) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()));
      } else {
        throw new Error('Failed to fetch properties');
      }
    } catch (error) {
      console.error('Error fetching properties:', error);
      toast.error('Failed to fetch properties');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (deletePropertyId === null) return;

    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`/api/delete-property/${deletePropertyId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        toast.success('Property deleted successfully');
        fetchProperties(user!.userId, token!);
      } else {
        throw new Error('Failed to delete property');
      }
    } catch (error) {
      console.error('Error deleting property:', error);
      toast.error('Failed to delete property');
    } finally {
      setDeletePropertyId(null);
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="container mx-auto px-4 py-8 bg-gray-900 text-white">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Manage Properties</h1>
          <Link href="/dashboard/add-property">
            <p className="flex items-center bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
              <FiPlus className="mr-2" /> Add Property
            </p>
          </Link>
        </div>
        {isLoading ? (
          <p>Loading properties...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {properties.length > 0 ? (
              properties.map(property => (
                <div key={property.id} className="bg-gray-800 rounded-lg p-4 shadow-md flex flex-col">
                 
                  {property.images && property.images[0] && (
                    <Image src={property.images[0]} alt={property.title} width={320} height={200} className="w-full h-40 object-cover rounded-lg mb-4" />
                  )}
                   <h2 className="text-lg font-bold text-white mb-2">{property.title}</h2>
                  <p className="text-sm text-gray-400">
                    {new Date(property.created_at).toLocaleDateString('en-US', {
                      month: 'long', day: 'numeric', year: 'numeric'
                    })}
                  </p>
                  <div className="flex items-center justify-between mt-4">
                    <Link href={`/dashboard/edit-property/${property.id}`}>
                      <p className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded">
                        <FiEdit className="inline-block" />
                      </p>
                    </Link>
                    <Link href={`/properties/${property.slug}`}>
                      <p className="bg-lime-500 hover:bg-lime-600 text-white px-2 py-1 rounded">
                        <FiEye className="inline-block" />
                      </p>
                    </Link>
                    <button className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded" onClick={() => setDeletePropertyId(property.id)}>
                      <FiTrash className="inline-block" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p>No properties found.</p>
            )}
          </div>
        )}
      </div>
      {deletePropertyId !== null && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-4 rounded-lg w-full max-w-md">
            <p className="text-lg font-bold mb-2">Confirm Deletion</p>
            <p className="mb-4">Are you sure you want to delete this property?</p>
            <div className="flex justify-end">
              <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded mr-2" onClick={handleDelete}>Delete</button>
              <button className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded" onClick={() => setDeletePropertyId(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
