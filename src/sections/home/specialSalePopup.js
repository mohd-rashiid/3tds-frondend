import PropTypes from 'prop-types';
import React, { useState, useEffect } from 'react';

import {Box, Card, Grid, Dialog, Button, CardMedia, Typography,CardContent, DialogActions  } from '@mui/material';

export default function SpecialSalePopup({ data }) {
    
  const [open, setOpen] = useState(false);
  const handleClose = () => {
    setOpen(false);
  };
  useEffect(() => {
    const hasVisited = localStorage.getItem('hasVisited');
    if (!hasVisited) {
        
        setOpen(true);
        localStorage.setItem('hasVisited', 'true');
    }
  }, []);
  console.log('data', data);
  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
    <Typography variant="h5" fontWeight="bold" color="primary" sx={{ p: 3, textAlign: "center" }}>
      🎉 Special Offers Just for You! 🎉
    </Typography>

    <Box sx={{ maxHeight: "60vh", overflowY: "auto", p: 2 }}>
      <Grid container spacing={3} justifyContent="center">
        {data?.map((item, key) => (
          <Grid item xs={12} sm={6} md={4} key={key}>
            <Card
              sx={{
                borderRadius: "12px",
                boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
                transition: "transform 0.3s ease",
                "&:hover": { transform: "scale(1.05)" },
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={item?.items?.[0]?.images?.[0]?.url}
                alt="Special Offer"
                sx={{ objectFit: "cover", borderRadius: "12px 12px 0 0" }}
              />
              <CardContent sx={{ textAlign: "center" }}>
                <Typography variant="h6" fontWeight="bold" color="black">
                  {item?.title?.en || "Exciting Offer"}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item?.items?.[0]?.name?.en || "Limited-time deal available now!"}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>

    <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
      <Button onClick={handleClose} variant="contained" color="primary" sx={{ borderRadius: "20px", px: 4 }}>
        Close
      </Button>
    </DialogActions>
  </Dialog>
  );
}

SpecialSalePopup.propTypes = {
  data: PropTypes.any,
};
