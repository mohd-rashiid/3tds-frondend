// // import PropTypes from 'prop-types';

// import { Box, Typography } from '@mui/material';

// export default function ImageGrid({ data }) {
//   console.log('imagegridData', data);
//   return (
//     <Box>
//       <Typography>imageGrid</Typography>
//     </Box>
//   );
// }

import PropTypes from 'prop-types';

import { Box } from '@mui/system';
import { Typography } from '@mui/material';

import { RouterLink } from 'src/routes/components';

import useLocalizedText from 'src/hooks/useLocalizedText';

import Image from 'src/components/image';
import OspLink from 'src/components/link/osp-link';

export default function ImageGrid({ data }) {
  console.log('ImageGrid', data);
  const getText = useLocalizedText();
  const gridSize = data?.grid_size;

  return (
    <>
      <Typography variant="h4" textAlign="center" py={3}>
        {' '}
        {getText('customer_snaps')}
      </Typography>
      <OspLink component={RouterLink} href={data?.link || ''}>
        <Box
          display="grid"
          gridTemplateColumns={{
            xs: `repeat(${gridSize?.sm}, 1fr)`,
            sm: `repeat(${gridSize?.sm}, 1fr)`,
            md: `repeat(${gridSize?.lg}, 1fr)`,
            //   lg: `repeat(${gridSize?.lg || 1}, 1fr)`,
            // sm: `repeat(${gridSize?.sm || 2}, 1fr)`,
          }}
        >
          {data?.images?.map((item, key) => (
            <Box
              sx={{
                width: '100%',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'row',
                // flexWrap: 'wrap',
              }}
            >
              <Image
                alt="image-grid"
                src={item?.url}
                // sx={{ width: '100%' }}
                imageStyle={{
                  height: '100%',
                  width: '100%',
                  maxHeight: 400,
                  objectFit: 'cover',
                }}
              />
            </Box>
          ))}
        </Box>
      </OspLink>
    </>
  );
}
ImageGrid.propTypes = {
  data: PropTypes.any,
};

// <CardMedia
//   component="img"
//   image={item?.url || 'image-grid'}
//   style={{
//     height: '100%',
//     width: '100%',
//     maxHeight: 400,
//     objectFit: 'cover',

//   }}
//   alt="image-grid"
// />
