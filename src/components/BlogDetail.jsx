// pages/BlogDetail.jsx
import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router';
import { BlogContext } from '../context/BlogContext';
import { ArrowLeft, User, Calendar, Clock } from 'lucide-react';

const BlogDetail = () => {
  const { id } = useParams();
  const { getBlogById } = useContext(BlogContext);
  const navigate = useNavigate();
  const blog = getBlogById(id);

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-700 mb-2">Article not found</h2>
          <button onClick={() => navigate('/blogs')} className="text-indigo-600 hover:underline text-sm">
            ← Back to Articles
          </button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long', day: 'numeric', year: 'numeric',
    });
  };

  const readingTime = Math.max(1, Math.ceil(blog.content?.split(' ').length / 200));

  const renderMarkdown = (text) => {
    if (!text) return '';
    return text
      .split('\n')
      .map((line) => {
        if (line.startsWith('## ')) return `<h2 class="text-xl font-bold text-slate-800 mt-8 mb-3">${line.slice(3)}</h2>`;
        if (line.startsWith('# ')) return `<h1 class="text-2xl font-bold text-slate-800 mt-8 mb-3">${line.slice(2)}</h1>`;
        if (line.startsWith('### ')) return `<h3 class="text-lg font-semibold text-slate-800 mt-6 mb-2">${line.slice(4)}</h3>`;
        if (line.startsWith('```')) return ''; // skip code fences
        if (line.trim() === '') return '<div class="mb-4"></div>';
        // inline bold/italic/code
        line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        line = line.replace(/\*(.*?)\*/g, '<em>$1</em>');
        line = line.replace(/`(.*?)`/g, '<code class="bg-slate-100 px-1.5 py-0.5 rounded text-sm font-mono text-indigo-700">$1</code>');
        return `<p class="text-slate-600 leading-relaxed mb-4">${line}</p>`;
      })
      .join('');
  };

  const renderContent = (text) => {
    if (!text) return '';
    const parts = text.split(/(```[\s\S]*?```)/g);
    return parts.map((part, i) => {
      if (part.startsWith('```')) {
        const code = part.replace(/```[a-z]*\n?/, '').replace(/```$/, '');
        return `<div class="bg-slate-100 rounded-xl px-5 py-4 my-4 overflow-x-auto"><code class="text-sm font-mono text-slate-700 whitespace-pre">${code}</code></div>`;
      }
      return renderMarkdown(part);
    }).join('');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-2xl mx-auto px-4 py-10">
        {/* Back */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-indigo-600 mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Articles
        </button>

        {/* Tags */}
        {blog.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {blog.tags.map((tag, i) => (
              <span key={i} className="text-xs px-2.5 py-1 bg-slate-200 text-slate-600 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h1 className="text-3xl font-bold text-slate-800 mb-4 leading-snug">{blog.title}</h1>

        {/* Meta */}
        <div className="flex items-center gap-5 text-sm text-slate-400 mb-8">
          <span className="flex items-center gap-1.5">
            <User className="h-4 w-4" />
            {blog.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            {formatDate(blog.publishedAt || blog.createdAt)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {readingTime} min read
          </span>
        </div>

        {/* Content */}
        <div
          className="prose max-w-none"
          dangerouslySetInnerHTML={{ __html: renderContent(blog.content) }}
        />
      </div>
    </div>
  );
};

export default BlogDetail;