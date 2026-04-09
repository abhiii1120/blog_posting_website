// components/BlogCard.jsx
import React, { useState, useRef, useEffect } from 'react';
import { Calendar, Clock, Eye, Edit2, Trash2, CheckCircle, MoreHorizontal, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router';

const BlogCard = ({ blog, onEdit, onDelete, onPublish, onUnpublish, isAuthor = true }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStatusStyle = (status) => {
    return status === 'published'
      ? 'bg-indigo-600 text-white'
      : 'bg-amber-100 text-amber-700';
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 px-5 py-4 hover:shadow-sm transition-all duration-200">
      <div className="flex items-start justify-between">
        {/* Left: title + status + excerpt */}
        <div className="flex-1 min-w-0 pr-4">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-base font-semibold text-slate-800 truncate">{blog.title}</h3>
            <span className={`shrink-0 px-2 py-0.5 rounded-full text-xs font-medium ${getStatusStyle(blog.status)}`}>
              {blog.status === 'published' ? 'Published' : 'Draft'}
            </span>
          </div>

          <p className="text-sm text-slate-500 line-clamp-1">
            {blog.excerpt || blog.content?.substring(0, 100)}
          </p>

          <p className="text-xs text-slate-400 mt-1">
            Last updated: {formatDate(blog.updatedAt)}
          </p>
        </div>

        {/* Right: 3-dot menu */}
        {isAuthor && (
          <div className="relative shrink-0" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <MoreHorizontal className="h-5 w-5" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-8 z-10 w-40 bg-white border border-slate-200 rounded-xl shadow-lg py-1">
                {/* View */}
                <button
                  onClick={() => { setDropdownOpen(false); navigate(`/blog/${blog.id}`); }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                >
                  <Eye className="h-4 w-4 text-slate-400" />
                  View
                </button>

                {/* Edit */}
                <button
                  onClick={() => { setDropdownOpen(false); onEdit(blog); }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                >
                  <Edit2 className="h-4 w-4 text-slate-400" />
                  Edit
                </button>

                {/* Publish / Unpublish */}
                {blog.status === 'draft' ? (
                  <button
                    onClick={() => { setDropdownOpen(false); onPublish(blog.id); }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <CheckCircle className="h-4 w-4 text-slate-400" />
                    Publish
                  </button>
                ) : (
                  <button
                    onClick={() => { setDropdownOpen(false); onUnpublish && onUnpublish(blog.id); }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <EyeOff className="h-4 w-4 text-slate-400" />
                    Unpublish
                  </button>
                )}

                {/* Delete */}
                <button
                  onClick={() => { setDropdownOpen(false); onDelete(blog.id); }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogCard;