'use client';

import Image from 'next/image';
import { Product } from '../types/product';
import { getProductImageUrl, getProductPriceInfo } from '../utils/productUtils';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  Box,
  Stack
} from '@mui/material';

const styles = {
  card: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    border: '1px solid #f0f0f0',
    borderRadius: 2,
    boxShadow: 'none',
    transition: 'all 0.2s ease-in-out',
    '&:hover': {
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      transform: 'translateY(-2px)'
    }
  },
  mediaContainer: {
    height: { xs: 200, sm: 250, md: 280 }, // Responsive height - smaller on mobile
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#f8f9fa'
  },
  badge: {
    position: 'absolute',
    top: { xs: 8, md: 12 }, // Smaller top margin on mobile
    left: { xs: 8, md: 12 }, // Smaller left margin on mobile
    backgroundColor: '#000',
    color: 'white',
    fontSize: { xs: '8px', md: '10px' }, // Smaller font on mobile
    fontWeight: 600,
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
    padding: { xs: '2px 6px', md: '4px 8px' }, // Smaller padding on mobile
    borderRadius: '2px',
    zIndex: 2
  },
  saleBadge: {
    backgroundColor: '#e74c3c'
  },
  exclusiveBadge: {
    backgroundColor: '#2c3e50'
  },
  newSeasonBadge: {
    backgroundColor: '#27ae60'
  },
  cardContent: {
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
    padding: { xs: '12px 8px', md: '16px 12px' }, // Smaller padding on mobile
    '&:last-child': {
      paddingBottom: { xs: '12px', md: '16px' }
    }
  },
  productName: {
    fontSize: { xs: '12px', md: '14px' }, // Smaller font on mobile
    fontWeight: 400,
    color: '#666',
    lineHeight: 1.4,
    marginBottom: { xs: '6px', md: '8px' }, // Smaller margin on mobile
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical'
  },
  priceContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: { xs: '4px', md: '8px' }, // Smaller gap on mobile
    marginBottom: { xs: '8px', md: '12px' } // Smaller margin on mobile
  },
  currentPrice: {
    fontSize: { xs: '14px', md: '16px' }, // Smaller font on mobile
    fontWeight: 600,
    color: '#000'
  },
  originalPrice: {
    fontSize: { xs: '12px', md: '14px' }, // Smaller font on mobile
    color: '#999',
    textDecoration: 'line-through'
  },
  discount: {
    fontSize: { xs: '10px', md: '12px' }, // Smaller font on mobile
    color: '#e74c3c',
    fontWeight: 600
  },
  colorVariants: {
    display: 'flex',
    gap: { xs: '4px', md: '6px' }, // Smaller gap on mobile
    marginTop: 'auto'
  },
  colorDot: {
    width: { xs: '10px', md: '12px' }, // Smaller dots on mobile
    height: { xs: '10px', md: '12px' },
    borderRadius: '50%',
    border: '1px solid #ddd',
    cursor: 'pointer',
    transition: 'transform 0.2s ease',
    '&:hover': {
      transform: 'scale(1.2)'
    }
  }
};

interface ProductCardProps {
  product: Product;
  onProductClick?: (product: Product) => void;
}

export default function ProductCard({ product, onProductClick }: ProductCardProps) {
  const imageUrl = getProductImageUrl(product);
  const { priceDisplay, isOnSale, minPrice } = getProductPriceInfo(product);

  const getPriceDisplay = () => {
    if (isOnSale && product.variants.length > 0) {
      const variant = product.variants[0];
      let currentPrice: number;
      let comparePrice: number | null = null;

      if (typeof variant.price === 'number') {
        currentPrice = variant.price;
        comparePrice = (variant as any).compareAtPrice;
      } else {
        currentPrice = parseFloat(variant.price.amount);
      }

      if (comparePrice && comparePrice > currentPrice) {
        const discountPercent = Math.round(((comparePrice - currentPrice) / comparePrice) * 100);
        return {
          current: `$${currentPrice.toFixed(2)}`,
          original: `$${comparePrice.toFixed(2)}`,
          discount: `(${discountPercent}% OFF)`
        };
      }
    }

    return {
      current: priceDisplay,
      original: null,
      discount: null
    };
  };

  const handleProductClick = () => {
    if (onProductClick) {
      onProductClick(product);
    }
  };

  const priceInfo = getPriceDisplay();

  return (
    <Card sx={styles.card} onClick={handleProductClick}>
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="div"
          sx={styles.mediaContainer}
        >
          <Image
            src={imageUrl}
            alt={product.title}
            fill
            style={{
              objectFit: 'cover',
              transition: 'transform 0.3s ease-in-out'
            }}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
        </CardMedia>

      </Box>

      <CardContent sx={styles.cardContent}>
        <Typography sx={styles.productName}>
          {product.title}
        </Typography>

        <Box sx={styles.priceContainer}>
          <Typography sx={styles.currentPrice}>
            {priceInfo.current}
          </Typography>
          {priceInfo.original && (
            <Typography sx={styles.originalPrice}>
              {priceInfo.original}
            </Typography>
          )}
          {priceInfo.discount && (
            <Typography sx={styles.discount}>
              {priceInfo.discount}
            </Typography>
          )}
        </Box>

      </CardContent>
    </Card>
  );
}
