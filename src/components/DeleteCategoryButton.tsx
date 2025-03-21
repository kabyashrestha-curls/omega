import React from 'react';

const DeleteCategoryButton: React.FC<{ id: number }> = ({ id }) => {
  const handleDelete = async () => {
    try {
      const res = await fetch('/api/categories/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        alert('Category deleted');
      } else {
        alert('Error deleting category');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return <button onClick={handleDelete}>Delete</button>;
};

export default DeleteCategoryButton;
