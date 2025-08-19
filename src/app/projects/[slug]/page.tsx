"use client";
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FaCalendarAlt, FaMoneyBillWave, FaUserTie, FaUserAlt } from 'react-icons/fa';
import ProjectBreadcrumbs from '@/components/ProjectBreadcrumbs';

interface Project {
  id: number;
  title: string;
  description: string; // Assuming description contains HTML
  image_url: string | null;
  created_at: string;
  category: string;
  user_id: number;
  date: string | null; // New field: Date
  amount: number; // New field: Amount
  client: string; // New field: Client
  content: string;
  key_experts: string; // New field: Key Experts
}

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const [project, setProject] = useState<Project | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [publisherName, setPublisherName] = useState<string>('');
  const [loading, setLoading] = useState(true);

  const router = useRouter();
  const { slug } = params;

  useEffect(() => {
    const fetchProjectDetail = async () => {
      try {
        const res = await fetch(`/api/get-project-by-slug/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setProject(data);
          fetchPublisherName(data.user_id); // Fetch publisher name using user_id
        } else {
          throw new Error('Project not found');
        }
      } catch (error) {
        console.error('Error fetching project detail:', error);
        router.push('/dashboard/manage-projects');
      } finally {
        setLoading(false);
      }
    };

    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/get-categories');
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    const fetchPublisherName = async (userId: number) => {
      try {
        const res = await fetch(`/api/get-user-name?userId=${userId}`);
        const data = await res.json();
        setPublisherName(data.name);
      } catch (error) {
        console.error('Error fetching publisher name:', error);
      }
    };

    if (slug) {
      fetchProjectDetail();
    }
    fetchCategories();
  }, [slug, router]);

  const isProjectOngoing = (date: string | null) => {
    return !date || date === '1969-12-31T18:30:00.000Z';
  };

  const renderSkeleton = () => (
    <div className="container mx-auto bg-slate-700 p-6">
      <div className="relative mb-5">
        <div className="w-full h-64 bg-slate-600 animate-pulse rounded-lg mb-2" />
        <div className="absolute bottom-4 left-4 text-4xl font-bold  bg-opacity-75 p-2 rounded text-slate-200">
          <div className="h-8 bg-slate-600 animate-pulse w-2/3" />
        </div>
      </div>
      <div className="bg-slate-200 text-slate-700 mb-10 rounded-lg shadow-md overflow-hidden">
        <div className="flex flex-col lg:flex-row p-5">
          <div className="w-full lg:w-2/3 lg:pr-5">
            <div className="prose prose-lg max-w-none p-5 bg-slate-300 rounded-lg">
              <div className="h-48 bg-slate-600 animate-pulse mb-2" />
              <div className="h-4 bg-slate-600 animate-pulse mb-2" />
              <div className="h-4 bg-slate-600 animate-pulse mb-2" />
              <div className="h-4 bg-slate-600 animate-pulse mb-2" />
            </div>
          </div>
          <div className="w-full lg:w-1/3 lg:pl-5 mt-5 lg:mt-0">
            <div className="bg-stone-300 p-4 rounded-lg shadow-md">
              <div className="h-6 bg-slate-600 animate-pulse mb-4 w-1/2" />
              <div className="h-4 bg-slate-600 animate-pulse mb-2 w-3/4" />
              <div className="h-4 bg-slate-600 animate-pulse mb-2 w-3/4" />
              <div className="h-4 bg-slate-600 animate-pulse mb-2 w-3/4" />
              <div className="h-4 bg-slate-600 animate-pulse w-3/4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return loading ? renderSkeleton() : (
    <div className="container mx-auto">
      {/* Breadcrumbs */}
      <ProjectBreadcrumbs
        projectTitle={project?.title}
        category={project?.category}
      />

      <div className="relative mb-5">
        {project?.image_url && (
          <img
            src={project.image_url}
            alt={project.title}
            className="w-full h-auto rounded-lg shadow-md"
          />
        )}
        <h1 className="absolute bottom-4 left-4 text-4xl font-bold bg-gray-900 bg-opacity-75 p-2 rounded text-slate-200">
          {project?.title}
        </h1>
      </div>
      <div className="bg-slate-200 text-slate-700 mb-10 rounded-lg shadow-md overflow-hidden">
        <div className="flex flex-col lg:flex-row p-5">
          <div className="w-full lg:w-2/3 lg:pr-5">
            <div dangerouslySetInnerHTML={{ __html: project?.content ?? '' }} />
          </div>
          <div className="w-full lg:w-1/3 lg:pl-5 mt-5 lg:mt-0">
            <div className="bg-stone-300 p-4 rounded-lg shadow-md mb-5">
              <p className="text-lg font-bold mb-4">Facts</p>
              <p className="text-m text-slate-700 mb-2">
                <FaCalendarAlt className="inline mr-2" />
                {project && isProjectOngoing(project.date)
                  ? 'Project Ongoing'
                  : project
                    ? `Completed: ${new Date(project.date!).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}`
                    : 'N/A'}
              </p>
              <p className="text-m text-slate-700 mb-2">
                <FaMoneyBillWave className="inline mr-2" />
                Project Construction Cost: NPR {project?.amount ?? 'N/A'}
              </p>
              <p className="text-m text-slate-700 mb-2">
                <FaUserTie className="inline mr-2" />
                Client: {project?.client ?? 'N/A'}
              </p>
            </div>
            <div className="bg-slate-300 p-4 rounded-lg shadow-md">
              <p className="text-lg font-bold mb-4">Key Experts</p>
              <p className="text-m text-slate-700 mb-2">
                <FaUserAlt className="inline mr-2" />
                {project?.key_experts ?? 'N/A'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
