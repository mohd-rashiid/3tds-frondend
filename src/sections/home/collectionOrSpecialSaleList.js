'use client';

import PropTypes from 'prop-types';
import dynamic from 'next/dynamic';

import { Stack, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';

import useTranslatedText from 'src/hooks/useTranslatedText';
import useImageTransformation from 'src/hooks/useImageTransformation';

import Image from 'src/components/image';

const OspLink = dynamic(() => import('src/components/link/osp-link'), { ssr: false });

const CollectionOrSaleData = ({ data, type }) => {
  const formatedImage = useImageTransformation(data?.logo?.url);
  const formatedAltText = useTranslatedText(data?.logo?.alt_text);
  const formatedCatName = useTranslatedText(data?.title);
  return (
    <OspLink
      href={paths.public.collectionView(data?.title?.english.replace(/ /g, '-'))}
      sx={{ '&:hover': { textDecoration: 'none' } }}
    >
      <Stack direction="row" flexDirection="column" alignItems="center">
        <Image
          src={formatedImage}
          alt={formatedAltText}
          sx={{ objectFit: 'contain', cursor: 'pointer', maxWidth: '100%', aspectRatio: 1 / 1 }}
        />
        <Typography textAlign="center" color="black" fontSize={12}>
          {formatedCatName}
        </Typography>
      </Stack>
    </OspLink>
  );
};

export default CollectionOrSaleData;

CollectionOrSaleData.propTypes = {
  data: PropTypes.any,
  type: PropTypes.any,
};
