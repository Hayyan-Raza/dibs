import { useState } from 'react';
import { X, Image as ImageIcon } from 'lucide-react';

export default function CreatePostModal({ onAddPost, onClose }) {
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]); // Defaults to today
  const [tagInput, setTagInput] = useState('');
  const [postImage, setPostImage] = useState(null);

  // Convert uploaded file into a local preview URL
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPostImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Split comma-separated string into a clean array of tags
    const tagsArray = tagInput
      .split(',')
      .map((tag) => tag.trim())
      .filter((tag) => tag !== '');

    const newPost = {
      id: Date.now(),
      authorName: 'Hayyan',
      location,
      date,
      caption,
      postImage,
      tags: tagsArray,
      likes: 0,
      dislikes: 0,
      comments: 0,
    };

    onAddPost(newPost); // Send new post back to parent Feed
    onClose(); // Close modal
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b">
          <h2 className="text-lg font-bold text-gray-900">Create Post</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-gray-500 hover:bg-gray-100 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-y-3">
          {/* Caption */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Caption
            </label>
            <textarea
              rows="3"
              placeholder="What's on your mind?"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="w-full border rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Location & Date */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Location
              </label>
              <input
                type="text"
                placeholder="e.g. Karachi, Pakistan"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Tags (comma separated)
            </label>
            <input
              type="text"
              placeholder="Watch, Apple Watch, iOS"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Image Upload + Preview */}
          <div>
            <label className="flex items-center justify-center gap-2 border-2 border-dashed rounded-lg p-3 cursor-pointer hover:bg-gray-50 text-sm text-gray-600">
              <ImageIcon className="w-5 h-5 text-blue-600" />
              <span>{postImage ? 'Change Photo' : 'Upload Photo'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            {postImage && (
              <img
                src={postImage}
                alt="Preview"
                className="mt-2 h-32 w-full object-cover rounded-lg"
              />
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg text-sm transition"
          >
            Post
          </button>
        </form>
      </div>
    </div>
  );
}
