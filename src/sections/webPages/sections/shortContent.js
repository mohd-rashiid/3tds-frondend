import PropTypes from 'prop-types';

import { Box, Stack } from '@mui/system';
import { Typography } from '@mui/material';

import { RouterLink } from 'src/routes/components';

import useTranslatedText from 'src/hooks/useTranslatedText';
import useImageTransformation from 'src/hooks/useImageTransformation';

import noImage from 'src/assets/images/product.png';

import Image from 'src/components/image';
import OspLink from 'src/components/link/osp-link';

export default function ShortContent({ data }) {
  return (
    <OspLink component={RouterLink} href={data?.link || ''}>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        height={`${data?.height}vh` || 'unset'}
        // px={isMobile ? 2 : 10}
        py={10}
        sx={{ backgroundColor: data?.bg_color, color: data?.fg_color }}
      >
        <Box
          gap={3}
          display="grid"
          // width="100%"
          rowGap={6}
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
            lg: 'repeat(4, 1fr)',
          }}
        >
          {data?.short_contents?.map((item, key) => (
            <Box key={key} display="flex" gap={2} alignItems="center">
              <ImageComponent imageData={item} />
              <Typography variant="h5">
                {
                  // eslint-disable-next-line react-hooks/rules-of-hooks
                  useTranslatedText(item?.title)
                }
              </Typography>
            </Box>
          ))}
        </Box>
      </Stack>
    </OspLink>
  );
}
ShortContent.propTypes = {
  data: PropTypes.any,
};

const ImageComponent = ({ imageData }) => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const transformedImage = useImageTransformation(imageData?.image?.url, 'w_500');
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const translatedText = useTranslatedText(
    imageData?.image?.alt_text ? imageData?.image?.alt_text : {}
  );
  return (
    <Image
      alt={translatedText}
      src={transformedImage || noImage}
      sx={{ width: 100, height: 100 }}
      imageStyle={{
        // aspectRatio: 1 / 1,
        objectFit: 'cover',
        width: 100,
        height: 100,
      }}
    />
  );
};

ImageComponent.propTypes = {
  imageData: PropTypes.any,
};
