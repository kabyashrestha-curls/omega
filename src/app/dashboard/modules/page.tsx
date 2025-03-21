// pages/dashboard/modules.tsx
"use client"
import { useRouter } from 'next/navigation';

const modules = [
  { id: 'about-us', name: 'About Us', path: 'about-us' },
  { id: 'contact', name: 'Contact', path: 'edit-contact' },
  { id: 'menu', name: 'Menu', path: 'edit-menu' },
  { id: 'profile', name: 'Profile', path: 'profile' },

];

const ModulesPage = () => {
  const router = useRouter();

  const handleEditModule = (path: string) => {
    router.push(`/dashboard/${path}`);
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {modules.map(module => (
          <div
            key={module.id}
            className="p-4 border rounded-lg shadow-md bg-white"
          >
            <h2 className="text-2xl font-semibold mb-4">{module.name}</h2>
            <button
              className="mt-4 py-2 px-4 bg-blue-500 text-white rounded"
              onClick={() => handleEditModule(module.path)}
            >
              Edit {module.name}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ModulesPage;
