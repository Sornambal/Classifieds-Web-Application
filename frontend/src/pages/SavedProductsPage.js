import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Box,
  CircularProgress,
  Alert
} from '@mui/material';
import { Favorite } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';

const SavedProductsPage = () => {
  const { user } = useAuth();
  const [savedProducts, setSavedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // For now, we'll simulate saved products since we don't have a saved products API
  // In a real app, you'd fetch this from an API endpoint
  useEffect(() => {
    if (user) {
      // Simulate loading saved products
      setTimeout(() => {
        // This would be replaced with actual API call
        setSavedProducts([]);
        setLoading(false);
      }, 1000);
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleToggleSaved = (productId) => {
    // In a real app, this would call an API to toggle saved status
    setSavedProducts(prev => prev.filter(p => p._id !== productId));
  };

  if (!user) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error">
          Please login to view your saved products
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
        <Favorite sx={{ mr: 2, color: 'error.main' }} />
        <Typography variant="h4" component="h1">
          Saved Products
        </Typography>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : savedProducts.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Favorite sx={{ fontSize: 64, color: 'grey.300', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No saved products yet
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Start browsing and save products you're interested in!
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {savedProducts.map((product) => (
            <Grid item key={product._id} xs={12} sm={6} md={4} lg={3}>
              <ProductCard
                product={product}
                onToggleSaved={handleToggleSaved}
                isSaved={true}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default SavedProductsPage;
