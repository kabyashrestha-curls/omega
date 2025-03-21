import React from 'react';

interface PostCardProps {
  title: string;
  content: string;
  imageUrl: string;
  createdAt: string;
}

const PostCard: React.FC<PostCardProps> = ({ title, content, imageUrl, createdAt }) => {
  return (
    <div className="border rounded-lg p-4 mb-4">
      {imageUrl && (
        <img src={imageUrl} alt={title} className="w-full h-64 object-cover mb-4 rounded" />
      )}
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p className="text-gray-700 mb-2">{content}</p>
      <p className="text-gray-500 text-sm">{new Date(createdAt).toLocaleString()}</p>
    </div>
  );
};

export default PostCard;
