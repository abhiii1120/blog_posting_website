import React, { useState } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { ArrowLeft, X, Save, Send } from "lucide-react";

const BlogForm = ({ initialData = null, onSubmit, isEditing = false, isModal = false }) => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: initialData?.title || "",
      excerpt: initialData?.excerpt || "",
      content: initialData?.content || "",
      tags: initialData?.tags || [],
      status: initialData?.status || "draft",
    },
  });

  const [tagInput, setTagInput] = useState("");
  const tags = watch("tags");

  const handleAddTag = (e) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (tags.length >= 5) return;
      if (!tags.includes(tagInput.trim())) {
        setValue("tags", [...tags, tagInput.trim()]);
      }
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setValue("tags", tags.filter((tag) => tag !== tagToRemove));
  };

  const submitHandler = (data, status) => {
    if (typeof onSubmit !== "function") {
      alert("onSubmit not configured");
      return;
    }
    onSubmit({ ...data, status });
  };

  return (
    <div className="px-8 py-8">
      {/* Header — hidden in modal since modal has its own close button */}
      {!isModal && (
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </button>
        </div>
      )}

      <h1 className="text-xl font-bold text-slate-800 mb-6">
        {isEditing ? "Edit Article" : "Create New Article"}
      </h1>

      <form className="space-y-5">
        {/* TITLE */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
          <input
            {...register("title", { required: "Title is required" })}
            className={`w-full px-4 py-2 border rounded-lg text-sm ${errors.title ? "border-red-400" : "border-gray-300"}`}
            placeholder="Enter a compelling title..."
          />
          {errors.title && (
            <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>
          )}
        </div>

        {/* EXCERPT */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Excerpt</label>
          <textarea
            {...register("excerpt")}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm"
            placeholder="Write a brief summary of your article..."
          />
          <p className="text-xs text-slate-400 mt-1">A short description that appears on the blog listing</p>
        </div>

        {/* CONTENT */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Content</label>
          <textarea
            {...register("content", { required: "Content is required" })}
            rows={10}
            className={`w-full px-4 py-2 border rounded-lg text-sm font-mono ${errors.content ? "border-red-400" : "border-gray-300"}`}
            placeholder="Write your article content here... (Markdown supported)"
          />
          <p className="text-xs text-slate-400 mt-1">Supports Markdown: ## for headers, **bold**, *italic*, `code`, etc.</p>
          {errors.content && (
            <p className="text-red-500 text-xs mt-1">{errors.content.message}</p>
          )}
        </div>

        {/* TAGS */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Tags</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {tags.map((tag, index) => (
              <span key={index} className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs flex items-center gap-1">
                #{tag}
                <button type="button" onClick={() => handleRemoveTag(tag)}>
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleAddTag}
            placeholder="Add tags (press Enter to add)"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm"
          />
          <p className="text-xs text-slate-400 mt-1">Add up to 5 tags to help readers find your article</p>
          {tags.length >= 5 && (
            <p className="text-red-500 text-xs mt-1">Maximum 5 tags allowed</p>
          )}
        </div>

        {/* BUTTONS */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={handleSubmit((data) => submitHandler(data, "draft"))}
            className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-slate-700 rounded-lg flex items-center justify-center gap-2 text-sm font-medium transition-colors"
          >
            <Save size={15} />
            Save as Draft
          </button>

          <button
            type="button"
            onClick={handleSubmit((data) => submitHandler(data, "published"))}
            className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center justify-center gap-2 text-sm font-medium transition-colors"
          >
            <Send size={15} />
            Publish
          </button>
        </div>
      </form>
    </div>
  );
};

export default BlogForm;