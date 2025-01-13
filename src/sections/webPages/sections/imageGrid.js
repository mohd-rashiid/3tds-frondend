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

import { RouterLink } from 'src/routes/components';

import Image from 'src/components/image';
import OspLink from 'src/components/link/osp-link';


export default function ImageGrid({ data }) {
  console.log('ImageGrid', data);
  const gridSize = data?.grid_size;

  return (
    <OspLink component={RouterLink} href={data?.link || ''}>
      <Box container>
        <Box
          display="grid"
          gridTemplateColumns={{
            sm: `repeat(${gridSize?.sm}, 1fr)`,
            lg: `repeat(${gridSize?.lg}, 1fr)`,
            //   lg: `repeat(${gridSize?.lg || 1}, 1fr)`,
            // sm: `repeat(${gridSize?.sm || 2}, 1fr)`,
          }}
          sx={{ overflow: 'hidden', display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }}
        >
          {data?.images?.map((item) => (
            <Image
              alt="image-grid"
              src={item?.url || 'image-grid'}
              sx={{ width: '50%', height: '100%' }}
              // imageStyle={{
              //   width: '100%',
              //   height: '100%',
              // }}
            />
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
          ))}
        </Box>
      </Box>
    </OspLink>
  );
}
ImageGrid.propTypes = {
  data: PropTypes.any,
};
