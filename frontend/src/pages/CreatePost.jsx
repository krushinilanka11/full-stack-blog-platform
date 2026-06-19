import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
export default function CreatePost() {
const [form, setForm] = useState({
title: '', content: '', summary: '',
coverImage: '', tags: '', status: 'published'
});
const [error, setError] = useState('');
const navigate = useNavigate();
const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
const handleSubmit = async (e) => {
e.preventDefault();
try {
    const payload = {
...form,
tags: form.tags.split(',').map(t => t.trim()).filter(Boolean)
};
await API.post('/posts', payload);
navigate('/dashboard');
} catch (err) { setError(err.response?.data?.message || 'Error creating post'); }
};
return (
<div className='create-post-page'>
<h1>Write a New Post</h1>
{error && <p className='error'>{error}</p>}
<form onSubmit={handleSubmit}>
<input name='title' placeholder='Post Title' value={form.title}
onChange={handleChange} required />
<input name='summary' placeholder='Short summary (max 300 chars)'
value={form.summary} onChange={handleChange} />
<input name='coverImage' placeholder='Cover Image URL'
value={form.coverImage} onChange={handleChange} />
<input name='tags' placeholder='Tags (comma separated: react, node, js)'
value={form.tags} onChange={handleChange} />
<textarea name='content' placeholder='Write your post content here...'
value={form.content} onChange={handleChange} rows={15} required />
<select name='status' value={form.status} onChange={handleChange}>
<option value='published'>Publish Now</option>
<option value='draft'>Save as Draft</option>
</select>
<button type='submit'>Publish Post</button>
</form>
</div>
);
}