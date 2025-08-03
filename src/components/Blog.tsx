import React, { useState } from 'react';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: number;
  image: string;
  category: string;
}

const Blog: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: 'The Future of Web Development: Trends to Watch in 2025',
      excerpt: 'Exploring the latest trends in web development, from AI integration to advanced performance optimization techniques.',
      content: 'The web development landscape continues to evolve at a rapid pace. In 2025, we\'re seeing exciting developments in AI integration, serverless architectures, and progressive web apps that are reshaping how we build digital experiences...',
      date: '2025-01-15',
      readTime: 8,
      image: 'https://images.pexels.com/photos/177598/pexels-photo-177598.jpeg',
      category: 'Technology',
    },
    {
      id: 2,
      title: 'Building Accessible Web Applications: A Complete Guide',
      excerpt: 'Learn how to create inclusive web experiences that work for everyone, regardless of their abilities or circumstances.',
      content: 'Accessibility isn\'t just a requirement—it\'s a responsibility. In this comprehensive guide, we\'ll explore practical strategies for building web applications that are usable by everyone...',
      date: '2025-01-10',
      readTime: 12,
      image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg',
      category: 'Design',
    },
    {
      id: 3,
      title: 'Optimizing React Performance: Tips and Best Practices',
      excerpt: 'Discover advanced techniques for optimizing React applications, from code splitting to efficient state management.',
      content: 'Performance optimization is crucial for delivering exceptional user experiences. In this article, we\'ll dive deep into React-specific optimization techniques that can significantly improve your application\'s performance...',
      date: '2025-01-05',
      readTime: 10,
      image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg',
      category: 'Development',
    },
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <section id="blog" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Latest Articles
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-8"></div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Thoughts, tutorials, and insights on web development, design, and technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 group cursor-pointer"
              onClick={() => setSelectedPost(post)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    {formatDate(post.date)}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    {post.readTime} min read
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-slate-600 mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center text-amber-600 font-medium group-hover:text-amber-700 transition-colors">
                  Read More
                  <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Blog Post Modal */}
        {selectedPost && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl max-w-4xl w-full max-h-[80vh] overflow-y-auto">
              <div className="relative">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full h-64 object-cover"
                />
                <button
                  onClick={() => setSelectedPost(null)}
                  className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/20 transition-colors"
                >
                  ×
                </button>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {selectedPost.category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    {formatDate(selectedPost.date)}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    {selectedPost.readTime} min read
                  </div>
                </div>
                <h1 className="text-3xl font-bold text-slate-800 mb-6">{selectedPost.title}</h1>
                <p className="text-lg text-slate-700 leading-relaxed mb-6">{selectedPost.excerpt}</p>
                <div className="prose prose-lg max-w-none">
                  <p className="text-slate-700 leading-relaxed">{selectedPost.content}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;