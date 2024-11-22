import NextImage from 'next/image';
import PropTypes from 'prop-types';
import { forwardRef } from 'react';

// ----------------------------------------------------------------------

const Image = forwardRef(
  (
    { priority = false, alt, src, loading = 'lazy', sx, width = 100, height = 100, className },
    ref
  ) => (
    <NextImage
      ref={ref} // Forward the ref to the NextImage component
      alt={alt}
      src={src}
      priority={priority}
      width={width}
      height={height}
      loading={priority ? undefined : loading}
      layout="responsive"
      unoptimized
      className={className}
      sizes="(max-width: 768px) 100vw, 600px"
      style={{
        ...sx,
      }}
      placeholder="blur"
      blurDataURL="/assets/imageLoading.gif"
    />
  )
);

Image.displayName = 'CustomImage';

Image.propTypes = {
  alt: PropTypes.string.isRequired,
  src: PropTypes.string.isRequired,
  width: PropTypes.number,
  height: PropTypes.number,
  loading: PropTypes.any,
  className: PropTypes.string,
  sx: PropTypes.object,
  priority: PropTypes.bool,
};

export default Image;
