import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Box,
  Button,
  CircularProgress,
  Alert
} from '@mui/material';
import { Search } from '@mui/icons-material';
import ProductCard from '../components/ProductCard';
import axios from 'axios';

const categories = [
  'all',
  'electronics',
  'vehicles',
  'property',
  'fashion',
  'home',
  'sports',
  'books',
  'other'
];

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  const fetchProducts = async (reset = false) => {
    try {
      setLoading(true);
      const params = {
        page: reset ? 1 : page,
        limit: 12,
        sort: sortBy === 'price_asc' ? 'price' : sortBy === 'price_desc' ? '-price' : '-createdAt'
      };

      if (searchTerm) {
        params.search = searchTerm;
      }

      if (selectedCategory !== 'all') {
        params.category = selectedCategory;
      }

      const res = await axios.get('/api/products', { params });

      if (reset) {
        setProducts(res.data.data);
        setPage(1);
      } else {
        setProducts(prev => [...prev, ...res.data.data]);
      }

      setHasMore(res.data.pagination?.next ? true : false);
      setError('');
    } catch (err) {
      setError('Failed to load products');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(true);
  }, [searchTerm, selectedCategory, sortBy]);

  const handleSearch = () => {
    fetchProducts(true);
  };

  const handleLoadMore = () => {
    setPage(prev => prev + 1);
    fetchProducts();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Find Your Perfect Item
      </Typography>

      {/* Search and Filters */}
      <Box sx={{ mb: 4, display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
        <TextField
          label="Search products..."
          variant="outlined"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyPress={handleKeyPress}
          sx={{ flexGrow: 1, minWidth: 200 }}
        />

        <TextField
          select
          label="Category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          sx={{ minWidth: 150 }}
        >
          {categories.map((category) => (
            <MenuItem key={category} value={category}>
              {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          label="Sort by"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="createdAt">Newest First</MenuItem>
          <MenuItem value="price_asc">Price: Low to High</MenuItem>
          <MenuItem value="price_desc">Price: High to Low</MenuItem>
        </TextField>

        <Button
          variant="contained"
          startIcon={<Search />}
          onClick={handleSearch}
        >
          Search
        </Button>
      </Box>

      {/* Error Message */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Products Grid */}
      {loading && products.length === 0 ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Grid container spacing={3}>
            {products.map((product) => (
              <Grid item key={product._id} xs={12} sm={6} md={4} lg={3}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>

          {/* Load More Button */}
          {hasMore && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Button
                variant="outlined"
                onClick={handleLoadMore}
                disabled={loading}
              >
                {loading ? <CircularProgress size={20} /> : 'Load More'}
              </Button>
            </Box>
          )}

          {/* No Products Message */}
          {!loading && products.length === 0 && (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography variant="h6" color="text.secondary">
                No products found. Try adjusting your search criteria.
              </Typography>
            </Box>
          )}
        </>
      )}
    </Container>
  );
};

export default HomePage;
