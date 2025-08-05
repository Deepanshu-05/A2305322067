import logger from '../utils/logger';

const getDatabase = () => {
  const db = sessionStorage.getItem('urlDatabase');
  // If no database exists in storage, initialize one
  return db ? JSON.parse(db) : { urls: [], stats: {} };
};

const saveDatabase = (db) => {
  sessionStorage.setItem('urlDatabase', JSON.stringify(db));
};

const generateShortCode = () => Math.random().toString(36).substring(2, 8);

export const mockShortenAPI = (urlsToShorten) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      logger('Mock API: Processing URL shortening request.');
      const db = getDatabase();

      const results = [];
      for (const urlData of urlsToShorten) {
        // Check for custom shortcode collision in the database
        if (urlData.customShortcode && db.urls.some(u => u.shortCode === urlData.customShortcode)) {
          // Reject the entire batch if one shortcode collides, as per typical API behavior
          return reject(new Error(`Shortcode "${urlData.customShortcode}" already exists.`));
        }

        const shortCode = urlData.customShortcode || generateShortCode();
        const expiryDate = new Date(Date.now() + (urlData.validity || 30) * 60 * 1000);
        
        const newUrl = {
          originalUrl: urlData.originalUrl,
          shortCode: shortCode,
          shortUrl: `http://localhost:3000/${shortCode}`,
          createdAt: new Date().toISOString(),
          expiresAt: expiryDate.toISOString(),
        };

        db.urls.push(newUrl);
        db.stats[shortCode] = { clicks: 0, clickData: [] };
        results.push(newUrl);
      }
      
      saveDatabase(db); // Save the updated database to sessionStorage
      logger('Mock API: Successfully shortened URLs.');
      resolve(results);
    }, 1000);
  });
};

export const mockGetStatsAPI = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            logger('Mock API: Fetching statistics.');
            const db = getDatabase(); // Read from sessionStorage
            const allStats = db.urls.map(url => ({
                ...url,
                ...(db.stats[url.shortCode] || { clicks: 0, clickData: [] })
            }));
            resolve(allStats);
        }, 500);
    });
};

export const mockGetUrlByShortCode = (shortCode) => {
     return new Promise((resolve, reject) => {
         setTimeout(() => {
             const db = getDatabase(); // Read from sessionStorage
             const url = db.urls.find(u => u.shortCode === shortCode);

             if (url) {
                // IMPORTANT: Also check if the URL has expired
                if (new Date(url.expiresAt) < new Date()) {
                    logger(`Mock API: Shortcode ${shortCode} has expired.`, 'warn');
                    return reject(new Error("URL has expired"));
                }

                // Log the click event
                db.stats[shortCode].clicks += 1;
                db.stats[shortCode].clickData.push({
                    timestamp: new Date().toISOString(),
                    source: document.referrer || 'Direct',
                    location: 'Unknown' // Coarse-grained location would require an external service
                });
                saveDatabase(db); // Save the updated click stats

                logger(`Mock API: Redirecting ${shortCode} to ${url.originalUrl}`);
                resolve(url.originalUrl);
             } else {
                logger(`Mock API: Shortcode ${shortCode} not found.`, 'error');
                reject(new Error("URL not found"));
             }
         }, 200);
     });
};