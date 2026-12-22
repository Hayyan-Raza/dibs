import sampleImg from '../assets/sample.png';
import test from '../assets/test.png'
import { Ellipsis, X,ThumbsUp,ThumbsDown,MessageCircle } from 'lucide-react';

export default function PostCard({
  authorName,
  authorAvatar,
  activity,
  group,
  date,
  location,
  subtitle,
  caption,
  postImage,
  likes = 0,
  dislikes = 0,
  comments = 0,
  tags = ["Watch","Apple Watch","IOS"]
}) {


  return (
    <div className="shadow-2xl w-150 rounded-xl bg-white overflow-hidden">
      {/* Upper section */}
      <div className="p-4">
        {/* Profile Header */}
        <div className="flex items-center gap-x-3">
          <a
            href="#"
            className="rounded-full overflow-hidden w-13 h-13 block shrink-0"
          >
            <img
              src={authorAvatar}
              alt="User profile"
              className="h-full w-full object-cover"
            />
          </a>

          <div className="leading-tight">
            <h2 className="text-xl font-bold text-gray-900">{authorName}</h2>
            <p className="text-xs font-medium text-gray-500">
              {group} · {date} · {location}
            </p>
          </div>

          {/* cross and menu icons */}
          <div className="ml-auto flex items-center gap-x-2 text-gray-500">
            <div className='bg-black text-[#CCFF00] font-semibold px-3 border border-gray-500 rounded-4xl'>
              {activity? activity : "Found"}
            </div>
            <button className="p-1 hover:bg-gray-100 rounded-full">
              <Ellipsis className="w-5 h-5" />
            </button>
            <button className="p-1 hover:bg-gray-100 rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Caption area */}
        <p className="mt-3 text-sm text-gray-800">
          caption of photo will be here
        </p>
      </div>

      {/* for tags pills */}
      <div className='flex flex-wrap gap-2 px-4 pt-3'>
        {tags.map((tag,index) => (
          <span key={index} className='bg-gray-200  px-2 rounded-4xl text-sm font-semibold'>
            #{tag}
          </span>
        ))}
      </div>

      {/* Middle section (Only renders if postImage exists) */}
      {postImage && (
        <div>
          <img src={postImage} alt="Post content" className="w-full object-cover" />
        </div>
      )}

      {/* Lower section (Likes/Comments) */}
      <div className='flex justify-start gap-x-5 p-4 items-center'>
        <div className='flex justify-start  gap-x-2 items-center'><ThumbsUp size={20}/> {likes}</div>
        <div className='flex justify-start gap-x-2 items-center'><ThumbsDown size={20}/> {dislikes}</div>
        <div className='flex justify-start gap-x-2 items-center'><MessageCircle size={20}/> {comments}</div>
      </div>
    </div>
  );
}
