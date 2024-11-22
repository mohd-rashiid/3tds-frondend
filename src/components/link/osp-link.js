import NextLink from 'next/link';
import PropTypes from 'prop-types';
import { forwardRef } from 'react';

const OspLink = forwardRef(({ href, children, sx, ...props }, ref) => {
  if (typeof href === 'string') {
    return (
      <NextLink
        href={href}
        passHref
        prefetch
        ref={ref}
        style={{
          textDecoration: 'none',
          '&:hover': { textDecoration: 'none' },
          color: 'black',
          position: 'relative',
          ...sx,
        }}
        {...props}
      >
        {children}
      </NextLink>
    );
  }
  return '';
});

OspLink.displayName = 'OspLink';

OspLink.propTypes = {
  href: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  sx: PropTypes.object,
};

export default OspLink;
