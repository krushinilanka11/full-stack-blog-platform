import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
export default function Home() {
const [posts, setPosts] = useState([]);
const [search, setSearch] = useState('');
const [loading, setLoading] = useState(true);
useEffect(() => {
const timer = setTimeout(async () => {
try {
const { data } = await API.get(`/posts?search=${search}`);
setPosts(data.posts);
} catch (err) { console.error(err); }
finally { setLoading(false); }
}, 400); // debounce: wait 400ms after user stops typing
return () => clearTimeout(timer);
}, [search]);
return (
<div className='home-page'>
<h1>Latest Posts</h1>
<input
type='text'
placeholder='Search posts...'
value={search}
onChange={e => setSearch(e.target.value)}
className='search-input'
/>
{loading ? <p>Loading...</p> : (
<div className='posts-grid'>
{posts.map(post => (
<div key={post._id} className='post-card'>
{post.coverImage && <img src={post.coverImage} alt={post.title} />}
<div className='post-card-body'>
<div className='tags'>
{post.tags.map(t => <span key={t} className='tag'>{t}</span>)}
</div>
<h2><Link to={`/post/${post._id}`}>{post.title}</Link></h2>
<p>{post.summary}</p>
<div className='post-meta'>
<img src={post.author.avatar} alt='' className='avatar-sm' />
<span>{post.author.username}</span>
<span>{new Date(post.createdAt).toLocaleDateString()}</span>
<span>❤ {post.likes.length}</span>
</div>
</div>
</div>
))}
</div>
)}
</div>
);
}