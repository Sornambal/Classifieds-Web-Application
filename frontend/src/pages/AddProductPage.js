import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Alert } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import ProductForm from '../components/ProductForm';
import axios from 'axios';
import { toast } from 'react-toastify';

const AddProductPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Check if user is seller
  if (!user || user.role !== 'seller') {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error">
          Only sellers can add products. Please update your account type to seller.
        </Alert>
      </Container>
    );
  }

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError('');

    try {
      // Create FormData for file upload
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        if (key === 'images') {
          formData.images.forEach((file, index) => {
            data.append('images', file);
          });
        } else {
          data.append(key, formData[key]);
        }
      });

      const res = await axios.post('/api/products', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      toast.success('Product added successfully!');
      navigate(`/product/${res.data.data._id}`);
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to add product';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <ProductForm onSubmit={handleSubmit} loading={loading} />
    </Container>
  );
};

export default AddProductPage;
