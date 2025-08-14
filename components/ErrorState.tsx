import { Box, Typography, Button, Stack } from '@mui/material';
import { ErrorOutline } from '@mui/icons-material';

const styles = {
  container: {
    textAlign: 'center',
    py: 8
  },
  stack: {
    spacing: 3,
    alignItems: 'center',
    maxWidth: 400,
    mx: 'auto'
  },
  icon: {
    fontSize: 64,
    color: 'error.main'
  },
  button: {
    px: 4,
    py: 1.5,
    '&:hover': {
      bgcolor: 'error.dark'
    }
  }
};

interface ErrorStateProps {
  onRetry: () => void;
}

export default function ErrorState({ onRetry }: ErrorStateProps) {
  return (
    <Box sx={styles.container}>
      <Stack sx={styles.stack}>
        <ErrorOutline sx={styles.icon} />
        <Typography variant="h6" color="text.secondary">
          Failed to load products. Please try again.
        </Typography>
        <Button 
          variant="contained"
          color="error"
          onClick={onRetry}
          sx={styles.button}
        >
          Retry
        </Button>
      </Stack>
    </Box>
  );
}
