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
import { CardMedia } from '@mui/material';

import { RouterLink } from 'src/routes/components';

import OspLink from 'src/components/link/osp-link';

export default function ImageGrid({ data }) {
  console.log('ImageGrid', data);
  // const gridSize = data?.grid_size;
  const imageArray = [
    {
      img: 'https://res.cloudinary.com/babyday/image/upload/w_700,q_70/v1685361182/pages/ndrcyb6qdpicnftvlmik.jpg',
    },
    {
      img: 'https://res.cloudinary.com/babyday/image/upload/w_700,q_70/v1685361182/pages/ndrcyb6qdpicnftvlmik.jpg',
    },
    {
      img: 'https://res.cloudinary.com/babyday/image/upload/w_700,q_70/v1685361182/pages/ndrcyb6qdpicnftvlmik.jpg',
    },
    {
      img: 'https://res.cloudinary.com/babyday/image/upload/w_700,q_70/v1685361182/pages/ndrcyb6qdpicnftvlmik.jpg',
    },
    {
      img: 'https://res.cloudinary.com/babyday/image/upload/w_700,q_70/v1685361182/pages/ndrcyb6qdpicnftvlmik.jpg',
    },
  ];
  return (
    <OspLink component={RouterLink} href={data?.link || ''}>
      <Box container>
        <Box
          display="grid"
          gridTemplateColumns={{
            lg: `repeat(4, 1fr)`,
            sm: `repeat(2, 1fr)`,
            md: `repeat(3, 1fr)`,
            xs: `repeat(1, 1fr)`,
            //   lg: `repeat(${gridSize?.lg || 1}, 1fr)`,
            // sm: `repeat(${gridSize?.sm || 2}, 1fr)`,
          }}
          sx={{overflow: 'hidden',}}
        >
          {imageArray.map((item) => (
            <CardMedia
              component="img"
              image={item?.img || 'no photo'}
              style={{
                height: '100%',
                width: '100%',
                maxHeight: 400,
                objectFit: 'cover',
          
              }}
              alt="image-grid"
            />
          ))}
        </Box>
      </Box>
    </OspLink>
  );
}
ImageGrid.propTypes = {
  data: PropTypes.any,
};
