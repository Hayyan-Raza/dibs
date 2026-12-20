import sampleImg from '../assets/sample.png'
import testImg from '../assets/test.png'
import PostCard from './PostCard'
import CreatePostModal from './CreatePostModal';

export default function Feed() {
  
  const postsData = [
  {
    id: 1,
    authorName: 'Hayyan',
    authorAvatar: sampleImg,
    group: 'Voice of Customer',
    date: 'Aug 23',
    location : 'Pakistan',
    subtitle: ' · Aug 23 · Pakistan',
    caption: 'Caption of photo will be here',
    postImage: testImg,
    likes: 12,
    dislikes: 1,
    comments: 4,
  },
  {
    id: 2,
    authorName: 'Sara Khan',
    authorAvatar: sampleImg,
    group: 'Voice of Customer',
    date: 'Aug 23',
    location : 'Pakistan',
    subtitle: 'Product Designer · Aug 24 · Karachi',
    caption: 'A text-only post without an image works too!',
    postImage: null,
    likes: 34,
    dislikes: 0,
    comments: 9,
  },
];
  
  
    return (
          <section id="feed" className="max-w-6xl mx-auto px-6 py-16">

      <h2 className="text-3xl font-bold mb-8">
        Explore Community Reviews
      </h2>


    <div className="flex flex-col items-center gap-y-6 py-8 bg-gray-100 min-h-screen">
      {postsData.map((post) => (
        <PostCard
          key={post.id}
          authorName={post.authorName}
          group={post.group}
          date={post.date}
          location={post.location}
          authorAvatar={post.authorAvatar}
          subtitle={post.subtitle}
          caption={post.caption}
          postImage={post.postImage}
          likes={post.likes}
          dislikes={post.dislikes}
          comments={post.comments}
        />
      ))}
    </div>

          

    </section>
  );
}