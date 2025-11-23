import React from 'react';
import { Link } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  Box,
  IconButton
} from '@mui/material';
import { Favorite, FavoriteBorder } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const ProductCard = ({ product, onToggleSaved, isSaved = false }) => {
  const { isAuthenticated } = useAuth();

  const handleSaveToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleSaved) {
      onToggleSaved(product._id);
    }
  };

  return (
    <Card
      component={Link}
      to={`/product/${product._id}`}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        textDecoration: 'none',
        color: 'inherit',
        transition: 'transform 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 3
        }
      }}
    >
      <CardMedia
        component="img"
        height="200"
        image={product.images[0] || 'https://via.placeholder.com/400x300?text=No+Image'}
        alt={product.title}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography gutterBottom variant="h6" component="div" noWrap>
          {product.title}
        </Typography>

        <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold', mb: 1 }}>
          ${product.price}
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, mb: 1, flexWrap: 'wrap' }}>
          <Chip
            label={product.category}
            size="small"
            variant="outlined"
          />
          <Chip
            label={product.condition}
            size="small"
            color={product.condition === 'new' ? 'success' : 'default'}
          />
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          📍 {product.location}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          👤 {product.seller.name}
        </Typography>

        {isAuthenticated && (
          <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'flex-end' }}>
            <IconButton
              onClick={handleSaveToggle}
              color={isSaved ? 'error' : 'default'}
              size="small"
            >
              {isSaved ? <Favorite /> : <FavoriteBorder />}
            </IconButton>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default ProductCard;
