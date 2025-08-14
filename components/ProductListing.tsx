'use client';

import ProductCard from './ProductCard';
import SortDropdown from './SortDropdown';
import ErrorState from './ErrorState';
import { useProducts } from '../hooks/useProducts';
import { 
  Box, 
  Grid, 
  CircularProgress, 
  Typography, 
  Button, 
  Alert,
  Stack
} from '@mui/material';

const styles = {
  loadingContainer: {
    textAlign: 'center',
    py: 8
  },
  controlsContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    mb: 4
  },
  grid: {
    mb: 6
  },
  loadMoreButton: {
    bgcolor: 'black',
    color: 'white',
    px: 4,
    py: 1.5,
    fontWeight: 500,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    '&:hover': {
      bgcolor: 'grey.800'
    },
    '&:disabled': {
      opacity: 0.7
    }
  },
  errorAlert: {
    mt: 2
  },
  retryButton: {
    textDecoration: 'underline'
  }
};

export default function ProductListing() {
  const {
    products,
    isLoading,
    isLoadingMore,
    error,
    hasNextPage,
    currentSort,
    handleSort,
    handleLoadMore,
    handleRetry,
  } = useProducts();

  if (isLoading) {
    return (
      <Box sx={styles.loadingContainer}>
        <Stack direction="row" spacing={2} alignItems="center" justifyContent="center">
          <CircularProgress size={24} />
          <Typography variant="h6" color="text.secondary">
            Loading products...
          </Typography>
        </Stack>
      </Box>
    );
  }

  if (error && products.length === 0) {
    return <ErrorState onRetry={handleRetry} />;
  }

  return (
    <Box>
      <Box sx={styles.controlsContainer}>
        <SortDropdown onSort={handleSort} currentSort={currentSort} />
      </Box>

      <Grid container spacing={3} sx={styles.grid}>
        {products.map((product) => (
          <Grid size={{ xs: 6, sm: 6, md: 4, lg: 3 }} key={product.id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>

      {hasNextPage && (
        <Box textAlign="center">
          <Button
            onClick={handleLoadMore}
            disabled={isLoadingMore}
            variant="contained"
            size="medium"
            sx={styles.loadMoreButton}
            startIcon={isLoadingMore ? <CircularProgress size={16} color="inherit" /> : null}
          >
            {isLoadingMore ? 'Loading...' : 'Load More'}
          </Button>
        </Box>
      )}

      {error && products.length > 0 && (
        <Box sx={styles.errorAlert}>
          <Alert 
            severity="error" 
            action={
              <Button 
                color="inherit" 
                size="small" 
                onClick={handleLoadMore}
                sx={styles.retryButton}
              >
                Try again
              </Button>
            }
          >
            Failed to load more products
          </Alert>
        </Box>
      )}
    </Box>
  );
}