import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Link } from '@mui/material';

const ShortenedURLDisplay = ({ urls }) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Original URL</TableCell>
            <TableCell>Shortened URL</TableCell>
            <TableCell>Expires At</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {urls.map((url, index) => (
            <TableRow key={index}>
              <TableCell>{url.originalUrl}</TableCell>
              <TableCell>
                <Link href={url.shortUrl} target="_blank" rel="noopener noreferrer">
                  {url.shortUrl}
                </Link>
              </TableCell>
              <TableCell>{new Date(url.expiresAt).toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ShortenedURLDisplay;