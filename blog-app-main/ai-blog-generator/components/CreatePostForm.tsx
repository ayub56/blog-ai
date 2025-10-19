
import React, { useState } from 'react';
import { generateBlogPost, generateImage } from '../services/geminiService';
import { BlogPost } from '../types';
import Spinner from './Spinner';

interface CreatePostFormProps {
  onSave: (postData: Omit<BlogPost, 'id' | 'createdAt'>) => void;
  onCancel: () => void;
}

const CreatePostForm: React.FC<CreatePostFormProps> = ({ onSave, onCancel }) => {
  const [topic, setTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedPost, setGeneratedPost] = useState<Omit<BlogPost, 'id' | 'createdAt'> | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      setError('Please enter a topic.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedPost(null);

    try {
      const postContent = await generateBlogPost(topic);
      
      const imagePrompt = `A visually appealing blog post header image for an article titled: "${postContent.title}"`;
      const imageUrl = await generateImage(imagePrompt);

      const newPost = { ...postContent, imageUrl };
      setGeneratedPost(newPost);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSave = () => {
    if (generatedPost) {
      onSave(generatedPost);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Create a New Blog Post</h2>
      
      <form onSubmit={handleGenerate}>
        <div className="mb-4">
          <label htmlFor="topic" className="block text-sm font-medium text-slate-700 mb-1">
            Blog Post Topic
          </label>
          <input
            type="text"
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="e.g., The Future of Renewable Energy"
            disabled={isLoading}
          />
        </div>
        
        <div className="flex items-center justify-end space-x-4">
            <button
              type="button"
              onClick={onCancel}
              disabled={isLoading}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-md hover:bg-slate-200 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading || !topic.trim()}
              className="inline-flex justify-center items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? <Spinner size="sm" /> : 'Generate Post'}
              {isLoading && <span className="ml-2">Generating...</span>}
            </button>
        </div>
      </form>

      {error && <p className="mt-4 text-sm text-red-600 bg-red-50 p-3 rounded-md">{error}</p>}
      
      {generatedPost && (
        <div className="mt-8 border-t border-slate-200 pt-6">
          <h3 className="text-xl font-semibold mb-4">Generated Preview</h3>
          <div className="border border-slate-200 rounded-lg p-4 space-y-4">
            {generatedPost.imageUrl && <img src={generatedPost.imageUrl} alt={generatedPost.title} className="rounded-md w-full object-cover" />}
            <h4 className="text-2xl font-bold">{generatedPost.title}</h4>
            <p className="text-slate-600">{generatedPost.introduction}</p>
            <div className="whitespace-pre-wrap text-sm text-slate-700 bg-slate-50 p-3 rounded-md max-h-60 overflow-y-auto">
              {generatedPost.content}
            </div>
             <div className="flex flex-wrap gap-2">
                {generatedPost.tags.map(tag => (
                    <span key={tag} className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                        {tag}
                    </span>
                ))}
            </div>
          </div>
           <div className="mt-6 flex justify-end">
                <button
                    onClick={handleSave}
                    className="px-6 py-2 font-medium text-white bg-green-600 rounded-md shadow-sm hover:bg-green-700"
                >
                    Save Post
                </button>
            </div>
        </div>
      )}
    </div>
  );
};

export default CreatePostForm;
