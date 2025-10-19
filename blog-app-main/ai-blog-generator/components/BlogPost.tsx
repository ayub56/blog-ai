
import React, { useState } from 'react';
import { BlogPost as BlogPostType } from '../types';
import ConfirmationModal from './ConfirmationModal';

interface BlogPostProps {
  post: BlogPostType;
  onBack: () => void;
  onEdit: (post: BlogPostType) => void;
  onDelete: (postId: string) => void;
}

const BlogPost: React.FC<BlogPostProps> = ({ post, onBack, onEdit, onDelete }) => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const handleDeleteConfirm = () => {
    onDelete(post.id);
    setIsDeleteModalOpen(false);
  };

  return (
    <article className="bg-white rounded-lg shadow-lg p-6 sm:p-8 lg:p-10 max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="mb-6 text-sm font-medium text-indigo-600 hover:text-indigo-800"
      >
        &larr; Back to all posts
      </button>
      
      {post.imageUrl && (
        <div className="mb-6 rounded-lg overflow-hidden aspect-video">
            <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
        </div>
      )}

      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">{post.title}</h1>
      <div className="text-sm text-slate-500 mb-4">
        <span>{new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
      </div>
      <div className="flex flex-wrap gap-2 mb-6">
        {post.tags.map(tag => (
          <span key={tag} className="bg-slate-100 text-slate-700 text-xs font-medium px-2.5 py-0.5 rounded-full">
            {tag}
          </span>
        ))}
      </div>
      
      <div className="prose prose-indigo max-w-none">
        <p className="lead text-lg text-slate-600 mb-6">{post.introduction}</p>
        <div className="whitespace-pre-wrap">{post.content}</div>
      </div>

      <div className="border-t border-slate-200 mt-8 pt-6 flex items-center justify-end space-x-4">
        <button
          onClick={() => onEdit(post)}
          className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-md hover:bg-slate-200"
        >
          Edit
        </button>
        <button
          onClick={() => setIsDeleteModalOpen(true)}
          className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
        >
          Delete
        </button>
      </div>

      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setIsDeleteModalOpen(false)}
        title="Delete Post"
        message="Are you sure you want to delete this blog post? This action cannot be undone."
      />
    </article>
  );
};

export default BlogPost;
