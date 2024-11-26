import PropTypes from 'prop-types';
import { forwardRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';

const OspLink = forwardRef(({ href, children, sx, ...props }, ref) => {
  if (typeof href === 'string') {
    return (
      <RouterLink
        to={href}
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
      </RouterLink>
    );
  }
  return null;
});

OspLink.displayName = 'OspLink';

OspLink.propTypes = {
  href: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  sx: PropTypes.object,
};

export default OspLink;
