import PropTypes from 'prop-types';
import { forwardRef } from 'react';
import { Link } from 'react-router-dom';

const OspLink = forwardRef(({ href, children, sx, ...props }, ref) => {
  if (typeof href === 'string') {
    return (
      <Link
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
      </Link>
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
