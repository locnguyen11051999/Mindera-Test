import ProductListing from '../components/ProductListing';
import { Container, Box, Typography, Paper } from '@mui/material';

const styles = {
  root: {
    minHeight: '100vh',
    bgcolor: 'grey.50'
  },
  header: {
    background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%)',
    borderRadius: 0,
    py: 8
  },
  mainTitle: {
    fontSize: { xs: '3rem', sm: '4rem', lg: '5rem' },
    fontWeight: 300,
    color: 'white',
    mb: 2,
    letterSpacing: '0.05em'
  },
  subtitle: {
    fontSize: { xs: '1.5rem', sm: '2rem', lg: '2.5rem' },
    color: 'grey.300',
    fontWeight: 300,
    letterSpacing: '0.1em'
  },
  divider: {
    mt: 3,
    width: 96,
    height: 4,
    background: 'linear-gradient(90deg, transparent, white, transparent)',
    mx: 'auto',
    opacity: 0.5
  },
  container: {
    py: 4
  }
};

export default function Home() {
  return (
    <Box sx={styles.root}>
      {/* Header */}
      <Paper elevation={8} sx={styles.header}>
        <Container maxWidth="lg">
          <Box textAlign="center">
            <Typography variant="h1" sx={styles.mainTitle}>
              Collections
            </Typography>
            <Box sx={styles.divider} />
          </Box>
        </Container>
      </Paper>

      {/* Main Content */}
      <Container maxWidth="lg" sx={styles.container}>
        <ProductListing />
      </Container>
    </Box>
  );
}
