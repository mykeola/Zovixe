'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { BlogPost } from '@/types';
import { apiClient } from '@/lib/api-client';
import { useAuth } from '@/context/AuthContext';
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  ExternalLink,
  Upload,
  CheckCircle,
  Clock,
  Sparkles,
  RefreshCw,
  ArrowUpRight,
  Gift,
  FileText,
  Download,
  X,
} from 'lucide-react';

export function BlogStudioView() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isEditorOpen, setIsEditorOpen] = useState<boolean>(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Form state
  const [formTitle, setFormTitle] = useState('');
  const [formSlug, setFormSlug] = useState('');
  const [formExcerpt, setFormExcerpt] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formCategory, setFormCategory] = useState('Engineering');
  const [formStatus, setFormStatus] = useState<'draft' | 'published'>('draft');
  const [formFeaturedImage, setFormFeaturedImage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  // Freebie / Lead Magnet state
  const [formHasFreebie, setFormHasFreebie] = useState<boolean>(false);
  const [formFreebieTitle, setFormFreebieTitle] = useState<string>('');
  const [formFreebieDescription, setFormFreebieDescription] = useState<string>('');
  const [formFreebieFilePath, setFormFreebieFilePath] = useState<string>('');
  const [formFreebieFileName, setFormFreebieFileName] = useState<string>('');
  const [formFreebieButtonCta, setFormFreebieButtonCta] = useState<string>('Download Free Resource');
  const [isUploadingFreebie, setIsUploadingFreebie] = useState<boolean>(false);

  const fetchPosts = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await apiClient.getAdminBlogPosts({
        status: statusFilter,
        search,
      });
      if (res.success && res.data) {
        setPosts(res.data);
      }
    } catch (err) {
      console.error('Failed to load blog posts:', err);
    } finally {
      setIsLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    let active = true;
    fetchPosts();
    return () => {
      active = false;
    };
  }, [fetchPosts]);

  const openEditor = (post?: BlogPost) => {
    if (post) {
      setEditingPost(post);
      setFormTitle(post.title);
      setFormSlug(post.slug);
      setFormExcerpt(post.excerpt || '');
      setFormContent(post.content);
      setFormCategory(post.category);
      setFormStatus(post.status === 'published' ? 'published' : 'draft');
      setFormFeaturedImage(post.featured_image || '');
      setFormHasFreebie(Boolean(post.has_freebie));
      setFormFreebieTitle(post.freebie_title || '');
      setFormFreebieDescription(post.freebie_description || '');
      setFormFreebieFilePath(post.freebie_file_path || '');
      setFormFreebieFileName(post.freebie_file_name || '');
      setFormFreebieButtonCta(post.freebie_button_cta || 'Download Free Resource');
    } else {
      setEditingPost(null);
      setFormTitle('');
      setFormSlug('');
      setFormExcerpt('');
      setFormContent('');
      setFormCategory('Engineering');
      setFormStatus('draft');
      setFormFeaturedImage('');
      setFormHasFreebie(false);
      setFormFreebieTitle('');
      setFormFreebieDescription('');
      setFormFreebieFilePath('');
      setFormFreebieFileName('');
      setFormFreebieButtonCta('Download Free Resource');
    }
    setFeedback(null);
    setIsEditorOpen(true);
  };

  const handleFreebieUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingFreebie(true);
    try {
      const res = await apiClient.uploadBlogFreebie(file);
      if (res.success && res.data) {
        setFormFreebieFilePath(res.data.file_path);
        setFormFreebieFileName(res.data.file_name);
        if (!formFreebieTitle) {
          setFormFreebieTitle(file.name.replace(/\.[^/.]+$/, ''));
        }
        setFeedback({ type: 'success', message: `Freebie document '${res.data.file_name}' uploaded successfully!` });
      } else {
        setFeedback({ type: 'error', message: res.message || 'Freebie upload failed.' });
      }
    } catch {
      setFeedback({ type: 'error', message: 'Network error uploading freebie document.' });
    } finally {
      setIsUploadingFreebie(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    try {
      const res = await apiClient.uploadBlogImage(file);
      if (res.success && res.data?.url) {
        setFormFeaturedImage(res.data.url);
        setFeedback({ type: 'success', message: 'Featured image uploaded successfully!' });
      } else {
        setFeedback({ type: 'error', message: res.message || 'Image upload failed.' });
      }
    } catch (err) {
      setFeedback({ type: 'error', message: 'Network error uploading image.' });
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formContent.trim()) {
      setFeedback({ type: 'error', message: 'Please provide both title and content.' });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    const payload = {
      title: formTitle,
      slug: formSlug.trim() ? formSlug : undefined,
      excerpt: formExcerpt.trim() ? formExcerpt : undefined,
      content: formContent,
      category: formCategory,
      status: formStatus,
      featured_image: formFeaturedImage.trim() ? formFeaturedImage : undefined,
      has_freebie: formHasFreebie,
      freebie_title: formHasFreebie && formFreebieTitle.trim() ? formFreebieTitle.trim() : null,
      freebie_description: formHasFreebie && formFreebieDescription.trim() ? formFreebieDescription.trim() : null,
      freebie_file_path: formHasFreebie ? formFreebieFilePath : null,
      freebie_file_name: formHasFreebie ? formFreebieFileName : null,
      freebie_button_cta: formHasFreebie && formFreebieButtonCta.trim() ? formFreebieButtonCta.trim() : null,
    };

    try {
      if (editingPost) {
        const res = await apiClient.updateBlogPost(editingPost.id, payload);
        if (res.success) {
          setFeedback({ type: 'success', message: 'Article updated successfully!' });
          setTimeout(() => {
            setIsEditorOpen(false);
            fetchPosts();
          }, 800);
        } else {
          setFeedback({ type: 'error', message: res.message || 'Update failed.' });
        }
      } else {
        const res = await apiClient.createBlogPost(payload);
        if (res.success) {
          setFeedback({ type: 'success', message: 'Article created successfully!' });
          setTimeout(() => {
            setIsEditorOpen(false);
            fetchPosts();
          }, 800);
        } else {
          setFeedback({ type: 'error', message: res.message || 'Creation failed.' });
        }
      }
    } catch (err) {
      setFeedback({ type: 'error', message: 'Failed to process request.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (post: BlogPost) => {
    if (!window.confirm(`Are you sure you want to permanently delete "${post.title}"?`)) {
      return;
    }

    try {
      const res = await apiClient.deleteBlogPost(post.id);
      if (res.success) {
        setPosts((prev) => prev.filter((p) => p.id !== post.id));
      } else {
        alert(res.message || 'Failed to delete post.');
      }
    } catch (err) {
      alert('Network error deleting post.');
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            Blog Publishing Studio
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#1F1F1F] text-[#F5C518] border border-[#2E2E2E]">
              EDA Active
            </span>
          </h1>
          <p className="text-sm text-neutral-400 mt-1">
            Author and publish technical editorial articles across the Zovixe publication network.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openEditor()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-black font-bold text-xs shadow-md shadow-[#F5C518]/20 transition-all hover:-translate-y-0.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Draft New Article
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 bg-[#141414] border border-[#222222] rounded-2xl">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by title, excerpt..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#F5C518]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs text-neutral-400 font-medium">Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-xs text-white focus:outline-none focus:border-[#F5C518]"
          >
            <option value="all">All Articles</option>
            <option value="published">Published</option>
            <option value="draft">Drafts</option>
          </select>

          <button
            type="button"
            onClick={fetchPosts}
            title="Refresh"
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-[#1A1A1A] transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Articles Table */}
      <div className="border border-[#222222] rounded-3xl bg-[#141414] overflow-hidden">
        {isLoading ? (
          <div className="p-16 text-center text-neutral-400">
            <div className="w-8 h-8 border-2 border-neutral-700 border-t-[#F5C518] rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs font-mono uppercase tracking-wider">Accessing article database...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="p-16 text-center">
            <Sparkles className="w-8 h-8 text-[#F5C518] mx-auto mb-3" />
            <p className="text-white font-bold">No articles match your criteria</p>
            <p className="text-xs text-neutral-500 mt-1">Click &quot;Draft New Article&quot; to begin publishing.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-[#222222] bg-[#0E0E0E] text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Article</th>
                  <th className="py-3.5 px-4">Author</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F1F1F] text-xs text-neutral-300">
                {posts.map((post) => (
                  <tr key={post.id} className="hover:bg-[#1A1A1A] transition-colors group">
                    <td className="py-4 px-5 max-w-sm">
                      <div className="flex items-start gap-3">
                        {post.featured_image && (
                          <img
                            src={post.featured_image}
                            alt=""
                            className="w-12 h-10 object-cover rounded-xl border border-[#2A2A2A] shrink-0"
                          />
                        )}
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-bold text-white group-hover:text-[#F5C518] transition-colors line-clamp-1">
                              {post.title}
                            </p>
                            {post.has_freebie && (
                              <span className="inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#F5C518]/15 text-[#F5C518] border border-[#F5C518]/30 shrink-0">
                                <Gift className="w-2.5 h-2.5" />
                                Freebie
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-neutral-500 font-mono mt-0.5 line-clamp-1">
                            /{post.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-neutral-400">
                      {post.author.name}
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-[11px] px-2.5 py-1 rounded-full bg-[#1F1F1F] text-neutral-300 border border-[#2E2E2E] font-medium">
                        {post.category}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      {post.status === 'published' ? (
                        <span className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full bg-[#F5C518]/10 text-[#F5C518] border border-[#F5C518]/30 font-semibold">
                          <CheckCircle className="w-3 h-3" /> Published
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full bg-neutral-800 text-neutral-400 border border-neutral-700 font-semibold">
                          <Clock className="w-3 h-3" /> Draft
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-neutral-400 font-mono">
                      {post.published_at ? new Date(post.published_at).toLocaleDateString() : '—'}
                    </td>
                    <td className="py-4 px-5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditor(post)}
                          title="Edit Article"
                          className="p-2 rounded-xl text-neutral-400 hover:text-[#F5C518] hover:bg-[#252525] transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(post)}
                          title="Delete Article"
                          className="p-2 rounded-xl text-neutral-400 hover:text-red-400 hover:bg-[#252525] transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Editor Modal */}
      {isEditorOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-3xl bg-[#141414] border border-[#222222] rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            {/* Modal header */}
            <div className="p-6 border-b border-[#222222] flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {editingPost ? 'Edit Blog Article' : 'Draft New Article'}
                </h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Author: <span className="text-[#F5C518] font-bold">{user?.name}</span> ({user?.role_label})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                className="text-neutral-400 hover:text-white text-lg font-bold"
              >
                ✕
              </button>
            </div>

            {/* Feedback notification */}
            {feedback && (
              <div
                className={`p-3.5 text-xs font-semibold border-b ${
                  feedback.type === 'success'
                    ? 'bg-[#F5C518]/15 text-[#F5C518] border-[#F5C518]/30'
                    : 'bg-red-500/15 text-red-400 border-red-500/30'
                }`}
              >
                {feedback.message}
              </div>
            )}

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                  Article Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Modern Architecture for Distributed Web Apps"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-sm focus:outline-none focus:border-[#F5C518]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                    URL Slug (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="auto-generated-from-title"
                    value={formSlug}
                    onChange={(e) => setFormSlug(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518] font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                    Category
                  </label>
                  <input
                    type="text"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                  Short Excerpt
                </label>
                <input
                  type="text"
                  placeholder="Concise 1-2 sentence preview"
                  value={formExcerpt}
                  onChange={(e) => setFormExcerpt(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                  Featured Image URL or File Upload
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="https://images.unsplash.com/... or upload"
                    value={formFeaturedImage}
                    onChange={(e) => setFormFeaturedImage(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                  />
                  <label className="px-4 py-2.5 rounded-xl bg-[#1F1F1F] hover:bg-[#252525] border border-[#2E2E2E] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5 text-[#F5C518]" />
                    {isUploadingImage ? 'Uploading...' : 'Upload'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={isUploadingImage}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                  Article Body (Markdown / Technical text) *
                </label>
                <textarea
                  rows={8}
                  required
                  placeholder="## Write your article content here..."
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  className="w-full p-4 rounded-2xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518] font-mono leading-relaxed"
                />
              </div>

              {/* Lead Magnet / Freebie Attachment Section */}
              <div className="p-4 rounded-2xl bg-[#0E0E0E] border border-[#222222] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Gift className="w-4 h-4 text-[#F5C518]" />
                    <span className="text-xs font-bold text-white tracking-wide">
                      Gated Freebie / Lead Magnet Resource
                    </span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formHasFreebie}
                      onChange={(e) => setFormHasFreebie(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-neutral-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#F5C518]"></div>
                  </label>
                </div>

                <p className="text-[11px] text-neutral-400">
                  Attach a downloadable PDF, playbook, or checklist. Readers will be required to submit their Name & Email to unlock the resource directly on the article page.
                </p>

                {formHasFreebie && (
                  <div className="space-y-3 pt-2 border-t border-[#1C1C1C] animate-in fade-in duration-200">
                    <div>
                      <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1">
                        Freebie Title *
                      </label>
                      <input
                        type="text"
                        required={formHasFreebie}
                        placeholder="e.g. 2026 Agency Systems Architecture Playbook (PDF)"
                        value={formFreebieTitle}
                        onChange={(e) => setFormFreebieTitle(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1">
                        Freebie Value Proposition / Description
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Describe what framework, checklist, or template the reader gets by unlocking this resource."
                        value={formFreebieDescription}
                        onChange={(e) => setFormFreebieDescription(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518] resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1">
                          Resource File Upload (PDF, ZIP, DOCX) *
                        </label>
                        <div className="flex items-center gap-2">
                          <label className="w-full px-3.5 py-2 rounded-xl bg-[#1A1A1A] hover:bg-[#252525] border border-[#2E2E2E] text-neutral-300 text-xs font-semibold flex items-center justify-between cursor-pointer transition-colors">
                            <span className="truncate max-w-[170px]">
                              {formFreebieFileName ? formFreebieFileName : 'Select Document...'}
                            </span>
                            <span className="flex items-center gap-1 text-[#F5C518]">
                              <Upload className="w-3.5 h-3.5" />
                              {isUploadingFreebie ? 'Uploading...' : 'Browse'}
                            </span>
                            <input
                              type="file"
                              accept=".pdf,.zip,.doc,.docx"
                              onChange={handleFreebieUpload}
                              disabled={isUploadingFreebie}
                              className="hidden"
                            />
                          </label>
                          {formFreebieFileName && (
                            <button
                              type="button"
                              onClick={() => {
                                setFormFreebieFilePath('');
                                setFormFreebieFileName('');
                              }}
                              className="p-2 rounded-xl text-neutral-400 hover:text-red-400 hover:bg-[#1F1F1F]"
                              title="Remove file"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1">
                          Download Button CTA Text
                        </label>
                        <input
                          type="text"
                          placeholder="Download Free Blueprint"
                          value={formFreebieButtonCta}
                          onChange={(e) => setFormFreebieButtonCta(e.target.value)}
                          className="w-full px-3.5 py-2 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#1F1F1F]">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-bold text-neutral-300 uppercase tracking-wider">Publication Status:</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setFormStatus('draft')}
                      className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                        formStatus === 'draft'
                          ? 'bg-neutral-800 text-white border-neutral-600'
                          : 'bg-[#0A0A0A] text-neutral-500 border-[#222222]'
                      }`}
                    >
                      Draft
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormStatus('published')}
                      className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                        formStatus === 'published'
                          ? 'bg-[#F5C518] text-black border-[#F5C518]'
                          : 'bg-[#0A0A0A] text-neutral-500 border-[#222222]'
                      }`}
                    >
                      Publish Live
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditorOpen(false)}
                    className="px-4 py-2 rounded-full text-neutral-400 hover:text-white text-xs font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-black font-bold text-xs shadow-md shadow-[#F5C518]/20 transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? 'Saving...' : editingPost ? 'Update Article' : 'Save & Publish'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
