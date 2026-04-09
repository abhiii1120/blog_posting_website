import React, { useContext } from 'react';
import { useNavigate } from 'react-router';
import { BlogContext } from '../context/BlogContext';
import { User, Calendar } from 'lucide-react';

const BlogList = () => {
  const { allPublishedBlogs } = useContext(BlogContext);
  const navigate = useNavigate();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long', day: 'numeric', year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="text-center py-16 px-4">
        <h1 className="text-5xl font-bold text-slate-800 mb-4">
          Welcome to <span className="text-indigo-600">Inkwell</span>
        </h1>
        <p className="text-slate-500 text-lg max-w-xl mx-auto">
          Discover thoughtful articles on technology, programming, and software engineering from passionate writers.
        </p>
      </div>

      {/* Articles */}
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Latest Articles</h2>
          <span className="text-sm text-slate-500">{allPublishedBlogs.length} articles</span>
        </div>

        {allPublishedBlogs.length === 0 ? (
          <div className="text-center py-20 text-slate-400">No published articles yet.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allPublishedBlogs.map((blog) => (
              <div
                key={blog.id}
                onClick={() => navigate(`/blog/${blog.id}`)}
                className="bg-white border border-slate-200 rounded-xl p-6 cursor-pointer hover:shadow-md hover:border-indigo-300 transition-all duration-200 flex flex-col justify-between"
              >
                {/* Tags */}
                {blog.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {blog.tags.slice(0, 3).map((tag, i) => (
                      <span key={i} className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-800 mb-2 line-clamp-2 hover:text-indigo-600 transition-colors">
                  {blog.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-slate-500 line-clamp-3 mb-4 flex-1">
                  {blog.excerpt || blog.content?.substring(0, 120) + '...'}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-slate-400 pt-4 border-t border-slate-100">
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {blog.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formatDate(blog.publishedAt || blog.createdAt)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogList;