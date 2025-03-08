import React from 'react';
import PropTypes from 'prop-types';
import { useParams } from 'react-router';
import { enqueueSnackbar } from 'notistack';
import { m, AnimatePresence } from 'framer-motion';

import { Stack } from '@mui/system';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { Card, Button, Tooltip, Typography, IconButton, ClickAwayListener } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';
import { useLayoutStyle } from 'src/hooks/useLayoutStyle';
import useLocalizedText from 'src/hooks/useLocalizedText';
import useTranslatedText from 'src/hooks/useTranslatedText';

import Iconify from 'src/components/iconify';

function SocialShare({ product, isMobile, productIsNotAvailable }) {
  const rtl = useLayoutStyle();
  const getText = useLocalizedText();
  const params = useParams();

  // const { productRoute } = useProductPathname(product);
  // const formattedName = translatedProductName?.name?.english.replace(/ /g, '-');

  const translatedProductName = useTranslatedText(product?.name ? product?.name : '');

  // product share
  const shareBaseUrl = 'https://buildexstores.com/products/';
  const openMenu = useBoolean(false);
  const socialProductUrl = `${shareBaseUrl}${params?.id}`;

  // Share options
  const shareOptions = [
    {
      title: getText('whatsApp'),
      link: `https://api.whatsapp.com/send?text=${encodeURIComponent(
        `Checkout - ${translatedProductName}
        
${socialProductUrl}`
      )}`,
      icon: <Iconify icon="logos:whatsapp-icon" />,
    },
    {
      title: getText('instagram'),
      link: `https://www.instagram.com/?url=${encodeURIComponent(socialProductUrl)}`,
      icon: <Iconify icon="skill-icons:instagram" />,
    },
    {
      title: getText('facebook'),
      link: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(socialProductUrl)}`,
      icon: <Iconify icon="logos:facebook" />,
    },
    {
      title: getText('copy_link'),
      link: `${socialProductUrl}`,
      icon: <ContentCopyIcon fontSize="small" sx={{ color: 'gray' }} />,
    },
  ];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(socialProductUrl);
    enqueueSnackbar(`URL copied!`, {
      variant: 'success',
    });
    openMenu.onFalse();
  };

  return (
    <Tooltip title={productIsNotAvailable ? 'Product not available' : ''}>
      <Stack
        direction="row"
        spacing={3}
        justifyContent="center"
        sx={{
          width: isMobile ? '48px' : 'auto',
          height: '48px',
        }}
      >
        <Button
          variant="text"
          display="flex"
          sx={{
            '&:hover': { backgroundColor: 'transparent' },
            cursor: 'pointer',
            color: 'black',
            backgroundColor: isMobile ? '#fff' : 'transparent',
            alignItems: 'center',
            minWidth: '48px',
            minHeight: '48px',
            borderRadius: isMobile ? '50%' : '8px',
            mt: 1,
          }}
          disabled={productIsNotAvailable}
          onMouseEnter={() => openMenu.onTrue()}
          onMouseLeave={() => openMenu.onFalse()}
          onClick={() => openMenu.onTrue()}
        >
          {isMobile ? (
            <IconButton sx={{}}>
              <Iconify icon="ooui:share" width={20} />
            </IconButton>
          ) : (
            <Iconify
              icon={rtl ? 'bxs:share' : 'ooui:share'}
              width={16}
              sx={{ mr: 1, color: productIsNotAvailable ? 'gray' : 'black' }}
            />
          )}

          {!isMobile && getText('share')}

          {openMenu.value === true && (
            <ClickAwayListener onClickAway={() => openMenu.onFalse()}>
              <Card
                sx={{
                  minWidth: '150px',
                  position: 'absolute',
                  top: isMobile ? '55px' : '33px',
                  padding: isMobile ? '10px' : '15px 25px 15px 15px',
                  borderRadius: isMobile ? '10px' : '6px',
                  gap: '7px',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all ease-in-out',
                  alignItems: 'flex-start',
                  zIndex: 2,
                }}
              >
                <AnimatePresence>
                  {shareOptions?.map((item, key) => (
                    <m.div
                      key={key}
                      variants={subCategoryVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '2px',
                      }}
                      onClick={() => {
                        handleCopyLink();
                        if (item.title !== 'Copy Link') {
                          window.open(item.link, '_blank');
                        }
                      }}
                    >
                      <IconButton>{item.icon}</IconButton>
                      {!isMobile && (
                        <Typography
                          variant="body2"
                          sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1 }}
                        >
                          {item.title}
                        </Typography>
                      )}
                    </m.div>
                  ))}
                </AnimatePresence>
              </Card>
            </ClickAwayListener>
          )}
        </Button>
      </Stack>
    </Tooltip>
  );
}

export default SocialShare;

SocialShare.propTypes = {
  product: PropTypes.any,
  isMobile: PropTypes.bool,
  productIsNotAvailable: PropTypes.bool,
};

const subCategoryVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};
