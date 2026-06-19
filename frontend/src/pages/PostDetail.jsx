import { useEffect, useState } from 'react';

import { useParams } from 'react-router-dom';

import API from '../api/axios';

export default function PostDetail() {

  const { id } = useParams();

  const [post, setPost] = useState(null);

  const [comments, setComments] = useState([]);

  useEffect(() => {

    fetchData();

  }, []);

  const fetchData = async () => {

    try {

      const postData = await API.get(`/posts/${id}`);

      const commentData = await API.get(`/comments/${id}`);

      setPost(postData.data);

      setComments(commentData.data);

    }

    catch (err) {

      console.log(err);

    }

  };

  if (!post) return <p>Loading...</p>;

  return (

    <div>

      <h1>{post.title}</h1>

      <p>{post.content}</p>

      <h3>Comments</h3>

      {comments.map(comment => (

        <div key={comment._id}>

          <b>{comment.author.username}</b>

          <p>{comment.content}</p>

        </div>

      ))}

    </div>

  );

}