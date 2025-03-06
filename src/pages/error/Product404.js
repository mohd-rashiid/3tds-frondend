import { m } from 'framer-motion';

import { Box, Stack } from '@mui/system';
import Button from '@mui/material/Button';
import { List, ListItem } from '@mui/material';
import Typography from '@mui/material/Typography';

import { usePaths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { useScreenWidth } from 'src/hooks/useScreenWidth';

import { varBounce, MotionContainer } from 'src/components/animate';

// ----------------------------------------------------------------------

export default function Product404() {
  const { isMobile } = useScreenWidth();
  const paths = usePaths();
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 10,
        textAlign: 'start',
        maxWidth: '600px',
        margin: 'auto',
        px: '20px',
      }}
    >
      <MotionContainer>
        <m.div variants={varBounce().in}>
          <Typography variant={isMobile ? 'h6' : 'h4'} sx={{ mb: 2 }}>
            Sorry, Product Not Found!
          </Typography>
        </m.div>

        <m.div variants={varBounce().in}>
          <Typography sx={{ color: 'text.secondary' }}>
            It looks like the product you’re looking for is no longer available or the link may be
            incorrect. But don’t worry!
          </Typography>
        </m.div>

        <List>
          <ListItem>
            <Typography variant="body2">
              ✅ Try searching again – Use our search bar to find similar products.
            </Typography>
          </ListItem>
          <ListItem>
            <Typography variant="body2">
              ✅ Browse our latest collection – Explore our newest arrivals and best-sellers.
            </Typography>
          </ListItem>
          <ListItem>
            <Typography variant="body2">
              ✅ Need help? – Contact our support team, and we’ll be happy to assist you.
            </Typography>
          </ListItem>
        </List>

        <Stack flexDirection="row" alignItems="center" justifyContent="start" spacing={2}>
          <Button
            component={RouterLink}
            href={paths.public.products}
            size="small"
            variant="contained"
          >
            Explore our products
          </Button>
          <Button component={RouterLink} href="/" size="small" variant="outlined">
            Go to Home
          </Button>
        </Stack>
      </MotionContainer>
    </Box>
  );
}
