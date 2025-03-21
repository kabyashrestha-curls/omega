"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import jwt from 'jsonwebtoken';
import Link from 'next/link';
import { FiEdit, FiEye, FiTrash, FiPlus, FiList } from 'react-icons/fi'; // Import icons for edit, view, delete, add, and list
import Image from 'next/image'; // Import Image component for optimized image loading
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Import the CSS

interface Project {
  id: number;
  title: string;
  content: string;
  image_url: string | null;
  created_at: string;
  slug: string;
}

export default function ManageProjects() {
  const [user, setUser] = useState<{ userId: number; email: string } | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [deleteProjectId, setDeleteProjectId] = useState<number | null>(null); // State to hold project id for deletion
  const [isLoading, setIsLoading] = useState(true); // State to manage loading
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const user = jwt.decode(token) as { userId: number; email: string };
      setUser(user);
      fetchProjects(user.userId, token);
    } else {
      router.push('/login');
    }
  }, [router]);

  const fetchProjects = async (userId: number, token: string) => {
    try {
      const res = await fetch(`/api/get-projects?userId=${userId}`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      setProjects(data);
    } catch (error) {
      console.error('Error fetching projects:', error);
      toast.error('Failed to fetch projects.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (projectId: number) => {
    // Perform deletion without confirmation dialog
    const token = localStorage.getItem('token');
    const res = await fetch(`/api/delete-project/${projectId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      toast.success('Project deleted successfully');
      fetchProjects(user!.userId, token!); // Update projects after deletion
    } else {
      toast.error('Failed to delete project');
    }
  };

  return (
    <>
      <div className="container mx-auto px-4 py-8 bg-gray-900 text-white">
        <ToastContainer /> {/* Add ToastContainer here */}
        <div className="mb-8">
          {isLoading ? (
            <div className="flex items-center justify-between mb-8 animate-pulse">
              <div className="w-1/3 h-8 bg-gray-700 rounded"></div>
              <div className="flex space-x-4">
                <div className="w-32 h-8 bg-gray-700 rounded"></div>
                <div className="w-32 h-8 bg-gray-700 rounded"></div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-bold">Manage Projects</h1>
              <div className="flex space-x-4">
                <Link href="/dashboard/add-project">
                  <p className="flex items-center bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
                    <FiPlus className="mr-2" /> Add Project
                  </p>
                </Link>
                <Link href="/dashboard/manage-project-categories">
                  <p className="flex items-center bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">
                    <FiList className="mr-2" /> Manage Categories
                  </p>
                </Link>
              </div>
            </div>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {isLoading ? (
            Array(4).fill(0).map((_, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-4 shadow-md animate-pulse">
                <div className="h-8 bg-gray-700 rounded mb-4"></div>
                <div className="w-full h-32 bg-gray-700 rounded mb-4"></div>
                <div className="h-4 bg-gray-700 rounded mb-4"></div>
                <div className="flex items-center justify-end space-x-2 mt-4">
                  <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                  <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                  <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                </div>
              </div>
            ))
          ) : (
            projects.length > 0 ? (
              projects.map(project => (
                <div key={project.id} className="bg-gray-800 rounded-lg p-4 shadow-md flex flex-col justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-white mb-2">{project.title}</h2>
                    {project.image_url && (
                      <div className="w-full h-32 relative mb-2">
                        <Image
                          src={project.image_url}
                          alt={project.title}
                          layout="fill"
                          objectFit="cover"
                          className="rounded-lg"
                        />
                      </div>
                    )}
                    <p className="text-sm text-gray-400">
                      {new Date(project.created_at).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                  <div className="flex items-center justify-end space-x-2 mt-4">
                    <Link href={`/dashboard/edit-project/${project.id}`}>
                      <p className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded">
                        <FiEdit className="inline-block" />
                      </p>
                    </Link>
                    <Link href={`/projects/${project.slug}`}>
                      <p className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded">
                        <FiEye className="inline-block" />
                      </p>
                    </Link>
                    <button
                      className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded"
                      onClick={() => setDeleteProjectId(project.id)} // Set project id to delete on click
                    >
                      <FiTrash className="inline-block" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p>No projects found.</p>
            )
          )}
        </div>
      </div>
      {/* Delete confirmation modal */}
      {deleteProjectId && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-4 rounded-lg">
            <p className="text-lg font-bold mb-2">Confirm Deletion</p>
            <p className="mb-4">Are you sure you want to delete this project?</p>
            <div className="flex justify-end">
              <button
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded mr-2"
                onClick={() => {
                  handleDelete(deleteProjectId);
                  setDeleteProjectId(null); // Close modal after deletion
                }}
              >
                Delete
              </button>
              <button
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded"
                onClick={() => setDeleteProjectId(null)} // Close modal without deleting
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
