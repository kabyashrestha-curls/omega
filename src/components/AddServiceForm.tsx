"use client"
import { useState, FormEvent } from 'react';
import axios from 'axios';

const AddServiceForm = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [duration, setDuration] = useState('');
  const [category, setCategory] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [videoLink, setVideoLink] = useState('');
  const [image, setImage] = useState<File | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('duration', duration);
    formData.append('category', category);
    formData.append('subtitle', subtitle);
    formData.append('videoLink', videoLink);
    if (image) {
      formData.append('image', image);
    }

    try {
      const response = await axios.post('/api/services', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log('Service added:', response.data);
      setName('');
      setDescription('');
      setPrice('');
      setDuration('');
      setCategory('');
      setSubtitle('');
      setVideoLink('');
      setImage(null);
    } catch (error) {
      console.error('Error adding service:', error);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name:</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div>
        <label>Description:</label>
        <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} required />
      </div>
      <div>
        <label>Price:</label>
        <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
      </div>
      <div>
        <label>Duration:</label>
        <input type="number" value={duration} onChange={(e) => setDuration(e.target.value)} required />
      </div>
      <div>
        <label>Category:</label>
        <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} required />
      </div>
      <div>
        <label>Subtitle:</label>
        <input type="text" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} required />
      </div>
      <div>
        <label>Video Link:</label>
        <input type="text" value={videoLink} onChange={(e) => setVideoLink(e.target.value)} required />
      </div>
      <div>
        <label>Image:</label>
        <input type="file" onChange={handleImageChange} accept="image/*" />
      </div>
      <button type="submit">Add Service</button>
    </form>
  );
};

export default AddServiceForm;
