import { useEffect, useState } from 'react';
import API from '../api/axios';

export default function Dashboard() {

  const [posts, setPosts] = useState([]);

  useEffect(() => {

    fetchPosts();

  }, []);

  const fetchPosts = async () => {

    try {

      const { data } = await API.get('/posts');

      setPosts(data.posts);

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <div>

      <h1>Dashboard</h1>

      {posts.map(post => (

        <div key={post._id}>

          <h3>{post.title}</h3>

          <p>{post.summary}</p>

        </div>

      ))}

    </div>

  );

}