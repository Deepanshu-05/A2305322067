import React, { useState } from 'react';
import { Container, Typography, Box } from '@mui/material';
import URLInputForm from '../components/URLInputForm';
import ShortenedURLDisplay from '../components/ShortenedURLDisplay';
import logger from '../utils/logger';

const URLShortenerPage = () => {
  const [shortenedURLs, setShortenedURLs] = useState([]);

  const handleShorten = (newURLs) => {
    logger('New URLs have been shortened successfully.');
    setShortenedURLs([...shortenedURLs, ...newURLs]);
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Shorten a Long URL
      </Typography>
      <URLInputForm onShorten={handleShorten} />
      {shortenedURLs.length > 0 && (
        <Box mt={4}>
          <Typography variant="h5" gutterBottom>
            Your Shortened URLs
          </Typography>
          <ShortenedURLDisplay urls={shortenedURLs} />
        </Box>
      )}
    </Container>
  );
};

export default URLShortenerPage;