
import React, { useState } from 'react';
import { BlogPost as BlogPostType } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import BlogPostCard from './components/BlogPostCard';
import BlogPost from './components/BlogPost';
import CreatePostForm from './components/CreatePostForm';
import EditPostForm from './components/EditPostForm';

const App: React.FC = () => {
    const [posts, setPosts] = useState<BlogPostType[]>([]);
    const [currentView, setCurrentView] = useState<'list' | 'post' | 'create' | 'edit'>('list');
    const [selectedPost, setSelectedPost] = useState<BlogPostType | null>(null);

    const handleCreateNew = () => {
        setCurrentView('create');
        setSelectedPost(null);
    };

    const handleViewPost = (post: BlogPostType) => {
        setSelectedPost(post);
        setCurrentView('post');
    };

    const handleEditPost = (post: BlogPostType) => {
        setSelectedPost(post);
        setCurrentView('edit');
    };

    const handleDeletePost = (postId: string) => {
        setPosts(posts.filter(p => p.id !== postId));
        setCurrentView('list');
        setSelectedPost(null);
    };

    const handleSavePost = (postData: Omit<BlogPostType, 'id' | 'createdAt'>) => {
        const newPost: BlogPostType = {
            ...postData,
            id: `post-${Date.now()}-${Math.random()}`,
            createdAt: new Date(),
        };
        setPosts([newPost, ...posts]);
        setSelectedPost(newPost);
        setCurrentView('post');
    };

    const handleUpdatePost = (updatedPost: BlogPostType) => {
        setPosts(posts.map(p => (p.id === updatedPost.id ? updatedPost : p)));
        setSelectedPost(updatedPost);
        setCurrentView('post');
    };

    const handleBackToList = () => {
        setCurrentView('list');
        setSelectedPost(null);
    };

    const renderContent = () => {
        switch (currentView) {
            case 'create':
                return <CreatePostForm onSave={handleSavePost} onCancel={handleBackToList} />;
            case 'edit':
                if (selectedPost) {
                    return <EditPostForm post={selectedPost} onSave={handleUpdatePost} onCancel={handleBackToList} />;
                }
                return null;
            case 'post':
                if (selectedPost) {
                    return <BlogPost post={selectedPost} onBack={handleBackToList} onEdit={handleEditPost} onDelete={handleDeletePost} />;
                }
                return null;
            case 'list':
            default:
                return (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {posts.length > 0 ? (
                            posts.map(post => (
                                <BlogPostCard key={post.id} post={post} onView={() => handleViewPost(post)} />
                            ))
                        ) : (
                            <div className="col-span-full text-center text-slate-500 py-16">
                                <h2 className="text-2xl font-semibold">No blog posts yet.</h2>
                                <p className="mt-2">Why not create one?</p>
                            </div>
                        )}
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
            <Header onCreateNew={handleCreateNew} onGoHome={handleBackToList} showCreateButton={currentView === 'list'} />
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {renderContent()}
            </main>
            <Footer />
        </div>
    );
};

export default App;
