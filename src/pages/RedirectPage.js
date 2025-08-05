// src/pages/RedirectPage.js
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockGetUrlByShortCode } from '../services/api';
import { CircularProgress, Typography, Container, Box } from '@mui/material';
import logger from '../utils/logger';

const RedirectPage = () => {
  // useParams() hook gets the dynamic part of the URL, in this case, the short code.
  const { shortCode } = useParams();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [status, setStatus] = useState('Initializing...');

  useEffect(() => {
    // --- DEBUGGING LOG #1 ---
    // First, let's see if we are even receiving the shortCode from the URL.
    console.log(`[DEBUG] RedirectPage mounted. Received shortCode: '${shortCode}'`);
    logger(`Attempting to redirect for shortcode: ${shortCode}`);
    setStatus(`Looking for shortcode: ${shortCode}`);

    if (!shortCode) {
      setError('No shortcode provided in the URL.');
      return;
    }

    mockGetUrlByShortCode(shortCode)
      .then(originalUrl => {
        // --- DEBUGGING LOG #2 ---
        // If the promise resolves, we'll log the URL we found before redirecting.
        console.log(`[DEBUG] Found matching original URL: '${originalUrl}'. Redirecting now...`);
        setStatus(`Redirecting to: ${originalUrl}`);
        
        // Redirect by replacing the current page in the history.
        window.location.replace(originalUrl);
      })
      .catch(err => {
        // --- DEBUGGING LOG #3 ---
        // If the promise rejects, we will see the exact error message here.
        console.error('[DEBUG] mockGetUrlByShortCode threw an error:', err.message);
        logger(`Redirection failed: ${err.message}`, 'error');
        setError('The requested URL was not found or has expired.');
        setStatus('Error!');
      });
  // The dependency array tells React to re-run this effect only if `shortCode` or `navigate` changes.
  }, [shortCode, navigate]);

  // We are providing more detailed feedback on the UI while debugging.
  return (
    <Container sx={{ textAlign: 'center', mt: 10 }}>
        <Box>
            {error ? (
                <Typography color="error" variant="h5">{error}</Typography>
            ) : (
                <>
                    <CircularProgress />
                    <Typography variant="h6" mt={2}>{status}</Typography>
                </>
            )}
        </Box>
        <Box mt={4} p={2} sx={{ border: '1px dashed grey', textAlign: 'left' }}>
            <Typography variant="body2">
                <b>Debugging Info:</b><br/>
                - Check the browser's developer console (F12) for `[DEBUG]` messages.<br/>
                - Check the Application/Storage tab in DevTools to ensure `sessionStorage` contains a `urlDatabase` key.
            </Typography>
        </Box>
    </Container>
  );
};

export default RedirectPage;