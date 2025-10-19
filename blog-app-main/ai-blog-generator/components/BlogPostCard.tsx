
import React from 'react';
import { BlogPost } from '../types';

interface BlogPostCardProps {
  post: BlogPost;
  onView: () => void;
}

const BlogPostCard: React.FC<BlogPostCardProps> = ({ post, onView }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
      {post.imageUrl && (
        <div className="h-48 w-full overflow-hidden">
            <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-semibold text-slate-900 mb-2">{post.title}</h3>
        <p className="text-slate-600 text-sm mb-4 flex-grow">{post.introduction}</p>
        <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.slice(0, 3).map(tag => (
                <span key={tag} className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {tag}
                </span>
            ))}
        </div>
        <div className="mt-auto">
             <button
                onClick={onView}
                className="text-indigo-600 hover:text-indigo-800 font-semibold text-sm"
              >
                Read more &rarr;
            </button>
        </div>
      </div>
    </div>
  );
};

export default BlogPostCard;
