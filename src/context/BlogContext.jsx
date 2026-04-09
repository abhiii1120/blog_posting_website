// context/BlogContext.jsx
import React, { createContext, useState, useContext, useEffect } from "react";
import { AuthStore } from "./AuthContext";

export const BlogContext = createContext();

const DEFAULT_BLOGS = [
  {
    id: "default-1",
    title: "Getting Started with React Hooks",
    excerpt:
      "Learn how React Hooks can simplify your component logic and make your code more reusable.",
    content: `React Hooks revolutionized the way we write React components. Introduced in React 16.8, Hooks allow you to use state and other React features without writing a class component.

## Why Hooks?

Before Hooks, if you wanted to use state in a component, you had to use a class component. This led to complex lifecycle methods and hard-to-follow code.

## The useState Hook

The most basic Hook is useState. It lets you add state to functional components:

\`\`\`js
const [count, setCount] = useState(0);
\`\`\`

## The useEffect Hook

useEffect lets you perform side effects in your components. It serves the same purpose as componentDidMount, componentDidUpdate, and componentWillUnmount combined.

## Conclusion

Hooks make React code more readable, reusable, and easier to test. They represent the future of React development.`,
    tags: ["React", "JavaScript", "Web Development"],
    status: "published",
    author: "Sarah Chen",
    authorEmail: "sarah@example.com",
    createdAt: "2024-01-15T00:00:00.000Z",
    updatedAt: "2024-01-15T00:00:00.000Z",
    publishedAt: "2024-01-15T00:00:00.000Z",
  },
  {
    id: "default-2",
    title: "Building Scalable APIs with Node.js",
    excerpt:
      "Explore best practices for creating robust and scalable REST APIs using Node.js and Express.",
    content: `Building scalable APIs is a core skill for any backend developer. Node.js and Express make it straightforward to get started, but scaling requires careful planning.

## Project Structure

A clean project structure separates concerns — routes, controllers, services, and models each live in their own folders.

## Error Handling

Always use centralized error handling middleware in Express. This keeps your route handlers clean and your error responses consistent.

## Authentication

Use JWT tokens for stateless authentication. Store them securely and always validate on protected routes.

## Conclusion

With the right patterns, Node.js APIs can scale to handle millions of requests. Start simple, and refactor as you grow.`,
    tags: ["Node.js", "API", "Backend"],
    status: "published",
    author: "Sarah Chen",
    authorEmail: "sarah@example.com",
    createdAt: "2024-01-20T00:00:00.000Z",
    updatedAt: "2024-01-20T00:00:00.000Z",
    publishedAt: "2024-01-20T00:00:00.000Z",
  },
  {
    id: "default-3",
    title: "The Art of Clean Code",
    excerpt:
      "Discover the principles and practices that separate good code from great code.",
    content: `Clean code is not just about making code work — it's about making code that others (and future you) can read and maintain.

## Meaningful Names

Variable and function names should explain their purpose. Avoid single-letter names except for loop counters.

## Small Functions

Each function should do one thing and do it well. If your function is more than 20 lines, consider breaking it up.

## Avoid Magic Numbers

Replace raw numbers and strings with named constants. \`MAX_RETRIES = 3\` is far clearer than just \`3\`.

## Comments

Write code that doesn't need comments. When you do comment, explain *why*, not *what*.

## Conclusion

Clean code is a habit. With practice, writing readable, maintainable code becomes second nature.`,
    tags: ["Programming", "Best Practices", "Software Engineering"],
    status: "published",
    author: "Marcus Johnson",
    authorEmail: "marcus@example.com",
    createdAt: "2024-02-01T00:00:00.000Z",
    updatedAt: "2024-02-01T00:00:00.000Z",
    publishedAt: "2024-02-01T00:00:00.000Z",
  },
];

export const BlogProvider = ({ children }) => {
  const { user } = useContext(AuthStore);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);

  const allPublishedBlogs = [
    ...blogs.filter((b) => b.status === "published"),
    ...DEFAULT_BLOGS,
  ];

useEffect(() => {
  const storedBlogs = JSON.parse(localStorage.getItem('blogs') || '[]');
  setBlogs(storedBlogs);
}, []);

useEffect(() => {
  localStorage.setItem('blogs', JSON.stringify(blogs));
}, [blogs]);

  const createBlog = async (blogData) => {
    setLoading(true);
    try {
      const newBlog = {
        id: Date.now().toString(),
        ...blogData,
        author: user?.name,
        authorEmail: user?.email,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: blogData.status || "draft",
      };
      setBlogs((prev) => [newBlog, ...prev]);
      return { success: true, blog: newBlog };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const updateBlog = async (id, updatedData) => {
    setLoading(true);
    try {
      setBlogs((prev) =>
        prev.map((blog) =>
          blog.id === id
            ? { ...blog, ...updatedData, updatedAt: new Date().toISOString() }
            : blog,
        ),
      );
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const deleteBlog = async (id) => {
    setLoading(true);
    try {
      setBlogs((prev) => prev.filter((blog) => blog.id !== id));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const getBlogById = (id) => {
    return [...DEFAULT_BLOGS, ...blogs].find((blog) => blog.id === id);
  };

  const getBlogsByStatus = (status) =>
    blogs.filter((blog) => blog.status === status);

  const publishBlog = async (id) => {
    return updateBlog(id, {
      status: "published",
      publishedAt: new Date().toISOString(),
    });
  };

  const unpublishBlog = (id) => {
    return updateBlog(id, { status: "draft", publishedAt: null });
  };

  return (
    <BlogContext.Provider
      value={{
        blogs,
        allPublishedBlogs,
        loading,
        createBlog,
        updateBlog,
        deleteBlog,
        getBlogById,
        getBlogsByStatus,
        publishBlog,
        unpublishBlog,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
};
