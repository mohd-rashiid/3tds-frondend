import { m } from 'framer-motion';
import PropTypes from 'prop-types';
import { forwardRef } from 'react';

import { Box } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

// ----------------------------------------------------------------------

const Image = forwardRef(
  ({ alt, src, loading = 'lazy', sx, width = 100, height = 100, className, imageStyle }, ref) => {
    const isLoaded = useBoolean(false);

    return (
      <Box
        sx={{
          width: '100%',
          height: 'auto',
          position: 'relative',
          ...sx,
        }}
        className={className}
      >
        {!isLoaded && (
          <Box
            sx={{
              width: '100%',
              height: '100%',
              background: `linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)`,
              backgroundSize: '200% 100%',
              animation: 'loadingShimmer 2s infinite',
              position: 'absolute',
              top: 0,
              left: 0,
            }}
          />
        )}

        <m.img
          ref={ref}
          alt={alt}
          src={src}
          loading={loading} // eager
          width={width}
          height={height}
          style={{
            width: '100%',
            height: 'auto',
            objectFit: 'contain',
            ...imageStyle,
            opacity: isLoaded ? 1 : 0,
            transition: 'opacity 0.3s ease-in-out',
          }}
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={isLoaded ? { opacity: 1, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.5 }}
          onLoad={() => isLoaded.onTrue()}
          placeholder={<p>Image is loading...</p>}
        />
      </Box>
    );
  }
);

// Add Shimmer Animation Keyframes
const styles = document.createElement('style');
styles.innerHTML = `
@keyframes loadingShimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
`;
document.head.appendChild(styles);

Image.displayName = 'CustomImage';

Image.propTypes = {
  alt: PropTypes.string.isRequired,
  src: PropTypes.string.isRequired,
  width: PropTypes.number,
  height: PropTypes.number,
  loading: PropTypes.any,
  className: PropTypes.string,
  sx: PropTypes.object,
  imageStyle: PropTypes.object,
};

export default Image;
