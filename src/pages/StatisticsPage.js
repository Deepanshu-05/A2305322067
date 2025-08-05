import React, { useEffect, useState } from 'react';
import { Container, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { mockGetStatsAPI } from '../services/api';
import logger from '../utils/logger';

const StatisticsPage = () => {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    logger('Fetching statistics page data.');
    mockGetStatsAPI().then(data => {
      setStats(data);
      setLoading(false);
      logger('Successfully fetched statistics.');
    });
  }, []);

  if (loading) {
    return <CircularProgress />;
  }

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        URL Statistics
      </Typography>
      {stats.length === 0 ? (
        <Typography>No URLs have been shortened yet.</Typography>
      ) : (
        stats.map((url, index) => (
            <Accordion key={index} sx={{ mb: 2 }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                     <Typography sx={{ width: '50%', flexShrink: 0 }}>{url.shortUrl}</Typography>
                     <Typography sx={{ color: 'text.secondary' }}>Clicks: {url.clicks}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                   <TableContainer component={Paper}>
                      <Table size="small">
                        <TableBody>
                            <TableRow>
                                <TableCell>Original URL:</TableCell>
                                <TableCell>{url.originalUrl}</TableCell>
                            </TableRow>
                             <TableRow>
                                <TableCell>Created:</TableCell>
                                <TableCell>{new Date(url.createdAt).toLocaleString()}</TableCell>
                            </TableRow>
                             <TableRow>
                                <TableCell>Expires:</TableCell>
                                <TableCell>{new Date(url.expiresAt).toLocaleString()}</TableCell>
                            </TableRow>
                            {url.clickData.length > 0 && (
                                 <TableRow>
                                    <TableCell colSpan={2}>
                                         <Typography variant="h6" mt={2}>Click Details</Typography>
                                         <Table>
                                             <TableHead>
                                                 <TableRow>
                                                     <TableCell>Timestamp</TableCell>
                                                     <TableCell>Source</TableCell>
                                                     <TableCell>Location</TableCell>
                                                 </TableRow>
                                             </TableHead>
                                             <TableBody>
                                                 {url.clickData.map((click, i) => (
                                                     <TableRow key={i}>
                                                         <TableCell>{new Date(click.timestamp).toLocaleString()}</TableCell>
                                                         <TableCell>{click.source}</TableCell>
                                                         <TableCell>{click.location}</TableCell>
                                                     </TableRow>
                                                 ))}
                                             </TableBody>
                                         </Table>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                      </Table>
                   </TableContainer>
                </AccordionDetails>
            </Accordion>
        ))
      )}
    </Container>
  );
};

export default StatisticsPage;