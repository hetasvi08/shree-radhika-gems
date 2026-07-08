import { useState } from 'react';
import { FiPlus, FiEdit, FiTrash2, FiSearch, FiEye } from 'react-icons/fi';

const mockBlogs = [
  {
    id: '1',
    title: 'The Ultimate Guide to Burmese Rubies',
    author: 'Admin',
    category: 'Ruby',
    status: 'Published',
    views: 1250,
    createdAt: '2024-01-15',
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=100'
  },
  {
    id: '2',
    title: 'Sapphire Buying Tips for Beginners',
    author: 'Admin',
    category: 'Sapphire',
    status: 'Published',
    views: 890,
    createdAt: '2024-01-14',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=100'
  },
  {
    id: '3',
    title: 'Investing in Emeralds: What You Need to Know',
    author: 'Admin',
    category: 'Emerald',
    status: 'Draft',
    views: 0,
    createdAt: '2024-01-13',
    image: 'https://images.unsplash.com/photo-1599687359365-3bb2c1f0d5fe?w=100'
  },
];

export const BlogList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredBlogs = mockBlogs.filter(blog => {
    const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         blog.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || blog.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this blog post?')) {
      console.log('Delete blog:', id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#374151]">Blog</h1>
          <p className="text-[#9CA3AF]">Manage blog posts</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-[14px] bg-[#C9A227] px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#B89120] transition-colors">
          <FiPlus className="h-5 w-5" />
          Add Blog Post
        </button>
      </div>

      {/* Filters */}
      <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search blog posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-[14px] border border-[#E5E7EB] pl-10 pr-4 py-3 text-sm text-[#374151] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-[14px] border border-[#E5E7EB] px-4 py-3 text-sm text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
          </select>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredBlogs.map((blog) => (
          <div key={blog.id} className="rounded-[1.75rem] border border-[#E5E7EB] bg-white shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative h-48">
              <img
                src={blog.image}
                alt={blog.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute top-4 right-4">
                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                  blog.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {blog.status}
                </span>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-lg font-semibold text-[#374151] mb-2 line-clamp-2">{blog.title}</h3>
              <div className="flex items-center gap-2 text-sm text-[#9CA3AF] mb-4">
                <span>{blog.category}</span>
                <span>•</span>
                <span>{blog.views} views</span>
              </div>
              <div className="flex items-center justify-between text-sm text-[#9CA3AF] mb-4">
                <span>By {blog.author}</span>
                <span>{blog.createdAt}</span>
              </div>

              <div className="flex items-center gap-2">
                <button className="flex-1 inline-flex items-center justify-center gap-2 rounded-[14px] border border-[#E5E7EB] px-4 py-2 text-sm font-medium text-[#374151] hover:bg-[#F8F3E8] transition-colors">
                  <FiEye className="h-4 w-4" />
                  View
                </button>
                <button className="flex-1 inline-flex items-center justify-center gap-2 rounded-[14px] border border-[#E5E7EB] px-4 py-2 text-sm font-medium text-[#374151] hover:bg-[#F8F3E8] transition-colors">
                  <FiEdit className="h-4 w-4" />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(blog.id)}
                  className="rounded-[14px] border border-red-200 p-2 text-red-600 hover:bg-red-50 transition-colors"
                  title="Delete"
                >
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
