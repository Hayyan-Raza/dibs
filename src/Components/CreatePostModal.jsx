import { useState } from 'react';
import { X, Image as ImageIcon } from 'lucide-react';
import sampleImg from '../assets/sample.png';

export default function CreatePostModal({ onAddPost, onClose }) {
  const [activity, setActivity] = useState('Lost');
  const [authorName, setAuthorName] = useState('');
  const [group, setGroup] = useState('Campus Lost & Found');
  const [location, setLocation] = useState('');
  const [caption, setCaption] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [postImage, setPostImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setPostImage(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const today = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });

    const formattedTags = tagsInput
      .split(',')
      .map((tag) => tag.trim().replace(/^#/, ''))
      .filter(Boolean);

    const postPayload = {
      authorName: authorName || 'Anonymous',
      authorAvatar: sampleImg,
      activity,
      group,
      date: today,
      location: location || 'Karachi',
      caption,
      postImage,
      tags: formattedTags.length > 0 ? formattedTags : [activity],
    };

    try {
      const response = await fetch('http://localhost:5000/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postPayload),
      });

      if (!response.ok) throw new Error('Failed to save post');
      const savedPost = await response.json();

      if (onAddPost) onAddPost(savedPost);
      onClose();
    } catch (err) {
      console.error(err);
      alert('Could not connect to backend. Make sure node server.js is running!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/35 backdrop-blur-xs p-4">
      <div className="bg-white border border-gray-200 text-gray-900 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Create a Post</h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Lost / Found Toggle */}
          <div className="flex gap-3">
            {['Lost', 'Found'].map((type) => (
              <button
                type="button"
                key={type}
                onClick={() => setActivity(type)}
                className={`flex-1 py-2 rounded-full font-semibold cursor-pointer transition ${
                  activity === type
                    ? 'bg-[#CCFF00] text-black shadow-xs'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Your Name"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              required
              className="bg-gray-50 border border-gray-300 text-gray-900 placeholder-gray-400 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-zinc-800"
            />
            <input
              type="text"
              placeholder="Location (e.g., Library, Karachi)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              className="bg-gray-50 border border-gray-300 text-gray-900 placeholder-gray-400 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-zinc-800"
            />
          </div>

          <textarea
            rows="3"
            placeholder="Describe what you lost or found..."
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            required
            className="w-full bg-gray-50 border border-gray-300 text-gray-900 placeholder-gray-400 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-zinc-800"
          />

          <input
            type="text"
            placeholder="Tags separated by commas (e.g., Airpods, Apple, Keys)"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            className="w-full bg-gray-50 border border-gray-300 text-gray-900 placeholder-gray-400 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-zinc-800"
          />

          {/* Image Upload */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 cursor-pointer w-fit">
              <ImageIcon size={18} />
              <span>{postImage ? 'Change Photo' : 'Add Photo (Optional)'}</span>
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
                className="mt-2 h-32 w-full object-cover rounded-xl border border-gray-200"
              />
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#CCFF00] text-black font-bold py-2.5 rounded-full hover:opacity-90 transition cursor-pointer disabled:opacity-50 shadow-xs"
          >
            {loading ? 'Posting...' : 'Publish Post'}
          </button>
        </form>
      </div>
    </div>
  );
}
