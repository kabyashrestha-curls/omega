"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Import the CSS

interface MenuItem {
  id: number;
  title: string;
  url: string;
  position: number;
  parent_id: number | null;
  inactive: boolean;
  article_id?: number;
  children?: MenuItem[];
}

interface Article {
  id: number;
  article_title: string;
  slug: string;
}

const MenuBuilder = () => {
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [allMenuItems, setAllMenuItems] = useState<MenuItem[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [newMenuItem, setNewMenuItem] = useState<Partial<MenuItem>>({
    title: '',
    url: '',
    position: 0,
    parent_id: null,
    inactive: false,
    article_id: undefined,
  });
  const [editingMenuItem, setEditingMenuItem] = useState<MenuItem | null>(null);
  const [isLoadingMenus, setIsLoadingMenus] = useState(true);
  const [isLoadingArticles, setIsLoadingArticles] = useState(true);

  useEffect(() => {
    fetchMenus();
    fetchArticles();
  }, []);

  const fetchMenus = async () => {
    try {
      const response = await axios.get('/api/menus');
      const menuTree = buildMenuTree(response.data);
      setMenus(menuTree);
      setAllMenuItems(response.data);
    } catch (error) {
      console.error('Failed to fetch menus', error);
      toast.error('Failed to fetch menus.');
    } finally {
      setIsLoadingMenus(false);
    }
  };

  const fetchArticles = async () => {
    try {
      const response = await axios.get('/api/get-articles');
      setArticles(response.data);
    } catch (error) {
      console.error('Failed to fetch articles', error);
      toast.error('Failed to fetch articles.');
    } finally {
      setIsLoadingArticles(false);
    }
  };

  const addMenuItem = async () => {
    try {
      await axios.post('/api/menus', newMenuItem);
      toast.success('Menu item added successfully.');
      setNewMenuItem({ title: '', url: '', position: 0, parent_id: null, inactive: false, article_id: undefined });
      fetchMenus();
    } catch (error) {
      console.error('Failed to add menu item', error);
      toast.error('Failed to add menu item.');
    }
  };

  const updateMenuItem = async () => {
    if (editingMenuItem) {
      try {
        await axios.put('/api/menus', editingMenuItem);
        toast.success('Menu item updated successfully.');
        setEditingMenuItem(null);
        fetchMenus();
      } catch (error) {
        console.error('Failed to update menu item', error);
        toast.error('Failed to update menu item.');
      }
    }
  };

  const deleteMenuItem = async (id: number) => {
    try {
      await axios.delete('/api/menus', { data: { id } });
      toast.success('Menu item deleted successfully.');
      fetchMenus();
    } catch (error) {
      console.error('Failed to delete menu item', error);
      toast.error('Failed to delete menu item.');
    }
  };

  const startEditing = (menu: MenuItem) => {
    setEditingMenuItem(menu);
  };

  const cancelEditing = () => {
    setEditingMenuItem(null);
  };

  const buildMenuTree = (items: MenuItem[], parentId: number | null = null): MenuItem[] => {
    return items
      .filter(item => item.parent_id === parentId)
      .map(item => ({
        ...item,
        children: buildMenuTree(items, item.id),
      }));
  };

  const handleArticleSelection = (articleId: number | undefined) => {
    const selectedArticle = articles.find(article => article.id === articleId);
    if (selectedArticle) {
      setNewMenuItem({
        ...newMenuItem,
        title: selectedArticle.article_title,
        url: selectedArticle.slug,
      });
    }
  };

  const MenuTree = ({ items, level = 0 }: { items: MenuItem[]; level?: number }) => (
    <ul className={`pl-${level * 4} space-y-2`}>
      {items.map(item => (
        <li
          key={item.id}
          className={`p-4 border rounded-md ${editingMenuItem?.id === item.id ? 'bg-blue-100' : 'bg-gray-800'} border-gray-600`}
        >
          <div className="flex justify-between items-center">
            <div className="text-white">
              <strong>{item.title}</strong> - <span className="text-gray-400">{item.url}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => startEditing(item)}
                className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-400"
              >
                Edit
              </button>
              <button
                onClick={() => deleteMenuItem(item.id)}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-400"
              >
                Delete
              </button>
            </div>
          </div>
          {item.children && item.children.length > 0 && (
            <MenuTree items={item.children} level={level + 1} />
          )}
        </li>
      ))}
    </ul>
  );

  const renderSkeleton = (lines: number) => (
    <div className="space-y-4">
      {[...Array(lines)].map((_, index) => (
        <div key={index} className="h-8 bg-gray-700 rounded-md animate-pulse"></div>
      ))}
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 flex">
      <div className="w-1/3 p-4 bg-gray-900 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-white mb-4">Menu Form</h1>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-300 mb-2">
            {editingMenuItem ? 'Edit Menu Item' : 'Add New Menu Item'}
          </h2>
          <input
            type="text"
            placeholder="Title"
            value={editingMenuItem ? editingMenuItem.title || '' : newMenuItem.title || ''}
            onChange={(e) => {
              if (editingMenuItem) {
                setEditingMenuItem({ ...editingMenuItem, title: e.target.value });
              } else {
                setNewMenuItem({ ...newMenuItem, title: e.target.value });
              }
            }}
            className="w-full p-2 border border-gray-600 rounded-lg bg-gray-800 text-white"
          />
          <input
            type="text"
            placeholder="URL"
            value={editingMenuItem ? editingMenuItem.url || '' : newMenuItem.url || ''}
            onChange={(e) => {
              if (editingMenuItem) {
                setEditingMenuItem({ ...editingMenuItem, url: e.target.value });
              } else {
                setNewMenuItem({ ...newMenuItem, url: e.target.value });
              }
            }}
            className="w-full p-2 border border-gray-600 rounded-lg bg-gray-800 text-white"
          />
          <label className="block text-gray-300">Position</label>
          <input
            type="number"
            placeholder="Position"
            value={editingMenuItem ? editingMenuItem.position || 0 : newMenuItem.position || 0}
            onChange={(e) => {
              if (editingMenuItem) {
                setEditingMenuItem({ ...editingMenuItem, position: parseInt(e.target.value, 10) });
              } else {
                setNewMenuItem({ ...newMenuItem, position: parseInt(e.target.value, 10) });
              }
            }}
            className="w-full p-2 border border-gray-600 rounded-lg bg-gray-800 text-white"
          />
          <label className="block text-gray-300">Parent</label>
          <select
            value={editingMenuItem ? editingMenuItem.parent_id || '' : newMenuItem.parent_id || ''}
            onChange={(e) => {
              const parentId = e.target.value ? parseInt(e.target.value, 10) : null;
              if (editingMenuItem) {
                setEditingMenuItem({ ...editingMenuItem, parent_id: parentId });
              } else {
                setNewMenuItem({ ...newMenuItem, parent_id: parentId });
              }
            }}
            className="w-full p-2 border border-gray-600 rounded-lg bg-gray-800 text-white"
          >
            <option value="">Select Parent</option>
            {allMenuItems.map(item => (
              <option key={item.id} value={item.id}>{item.title}</option>
            ))}
          </select>
          <label className="block text-gray-300">Article</label>
          <select
            value={editingMenuItem ? editingMenuItem.article_id || '' : newMenuItem.article_id || ''}
            onChange={(e) => {
              const articleId = e.target.value ? parseInt(e.target.value, 10) : undefined;
              if (editingMenuItem) {
                setEditingMenuItem({ ...editingMenuItem, article_id: articleId });
              } else {
                setNewMenuItem({ ...newMenuItem, article_id: articleId });
                handleArticleSelection(articleId);
              }
            }}
            className="w-full p-2 border border-gray-600 rounded-lg bg-gray-800 text-white"
          >
            <option value="">Select Article</option>
            {articles.map(article => (
              <option key={article.id} value={article.id}>{article.article_title}</option>
            ))}
          </select>
          <label className="flex items-center space-x-2 text-gray-300">
            <input
              type="checkbox"
              checked={editingMenuItem ? editingMenuItem.inactive || false : newMenuItem.inactive || false}
              onChange={(e) => {
                if (editingMenuItem) {
                  setEditingMenuItem({ ...editingMenuItem, inactive: e.target.checked });
                } else {
                  setNewMenuItem({ ...newMenuItem, inactive: e.target.checked });
                }
              }}
              className="h-4 w-4"
            />
            <span>Inactive</span>
          </label>
          {editingMenuItem ? (
            <div className="flex gap-4 mt-4">
              <button onClick={updateMenuItem} className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-400">
                Update Menu Item
              </button>
              <button onClick={cancelEditing} className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-500">
                Cancel
              </button>
            </div>
          ) : (
            <button onClick={addMenuItem} className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-400 mt-4">
              Add Menu Item
            </button>
          )}
        </div>
      </div>
      <div className="w-2/3 p-4 bg-gray-900 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-white mb-4">Menu Tree</h1>
        {isLoadingMenus ? renderSkeleton(5) : <MenuTree items={menus} />}
      </div>
      <ToastContainer /> {/* Add ToastContainer here */}
    </div>
  );
};

export default MenuBuilder;
