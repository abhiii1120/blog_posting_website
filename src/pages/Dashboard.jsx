// pages/Dashboard.jsx
import React, { useContext, useState } from "react";
import { AuthStore } from "../context/AuthContext";
import { BlogContext } from "../context/BlogContext";
import { FileText, BookOpen, Clock, PlusCircle, X, Plus } from "lucide-react";
import BlogCard from "../components/BlogCard";
import BlogForm from "../components/BlogForm";

const Dashboard = () => {
  const { user } = useContext(AuthStore);
  const {
    blogs,
    createBlog,
    updateBlog,
    deleteBlog,
    publishBlog,
    unpublishBlog,
  } = useContext(BlogContext);

  const [formMode, setFormMode] = useState(null);

  const stats = {
    totalArticles: blogs.length,
    published: blogs.filter((b) => b.status === "published").length,
    drafts: blogs.filter((b) => b.status === "draft").length,
  };

  const handleSubmit = async (data) => {
    if (formMode === "create") {
      await createBlog(data);
    } else {
      await updateBlog(formMode.id, data);
    }
    setFormMode(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this article?")) {
      await deleteBlog(id);
    }
  };

  const handlePublish = async (id) => await publishBlog(id);
  const handleUnpublish = async (id) => await unpublishBlog(id);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-slate-50 to-slate-100">
      <main className="mx-auto max-w-5xl px-4 py-12">
        {/* Welcome Banner */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Dashboard
            </h1>
            <p className="mt-1 text-[#555555]">
              Manage your articles, {user?.name}
            </p>
          </div>

          {/* Create Article Button */}
          <div className="mb-6 flex justify-end">
            <button
              onClick={() => setFormMode("create")}
              className="inline-flex items-center px-4 py-2 bg-[#0056a4] text-white font-medium rounded-md text-sm transition-colors shadow-sm hover:shadow-md"
            >
              <Plus className="h-5 w-5 mr-2" />
              New Article
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Articles
                </p>
                <p className="text-3xl font-bold text-slate-800 mt-2">
                  {stats.totalArticles}
                </p>
              </div>
              <div className="h-12 w-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-indigo-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Published</p>
                <p className="text-3xl font-bold text-green-600 mt-2">
                  {stats.published}
                </p>
              </div>
              <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Drafts</p>
                <p className="text-3xl font-bold text-amber-600 mt-2">
                  {stats.drafts}
                </p>
              </div>
              <div className="h-12 w-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-amber-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Your Articles Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 ">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50">
            <h2 className="text-lg font-semibold text-slate-800">
              Your Articles
            </h2>
          </div>

          {blogs.length > 0 ? (
            <div className="p-6 h-full grid grid-cols-1  gap-4">
              {blogs.map((blog) => (
                <BlogCard
                  key={blog.id}
                  blog={blog}
                  onEdit={(blog) => setFormMode(blog)}
                  onDelete={handleDelete}
                  onPublish={handlePublish}
                  onUnpublish={handleUnpublish}
                  isAuthor={true}
                />
              ))}
            </div>
          ) : (
            <div className="p-12 text-center">
              <div className="max-w-sm mx-auto">
                <div className="h-20 w-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-10 w-10 text-slate-400" />
                </div>
                <h3 className="text-lg font-medium text-slate-800 mb-2">
                  No articles yet
                </h3>
                <p className="text-slate-500 mb-6">
                  Start writing your first article
                </p>
                <button
                  onClick={() => setFormMode("create")}
                  className="inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors"
                >
                  <PlusCircle className="h-5 w-5 mr-2" />
                  Create Article
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Modal Overlay */}
      {formMode && (
        <div className=" inset-0 z-500 flex absolute items-start justify-center bg-black/40 backdrop-blur-sm overflow-y-auto py-10">
          <div className="relative w-full max-w-2xl mx-4 bg-white rounded-2xl shadow-2xl">
            {/* Close button */}
            <button
              onClick={() => setFormMode(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* BlogForm — pass onSubmit and hide its own back button nav */}
            <BlogForm
              initialData={formMode !== "create" ? formMode : null}
              isEditing={formMode !== "create"}
              onSubmit={handleSubmit}
              isModal={true}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
