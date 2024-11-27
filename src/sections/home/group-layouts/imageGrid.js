import PropTypes from 'prop-types';

import { Grid } from '@mui/material';

import useTranslatedText from 'src/hooks/useTranslatedText';
import useImageTransformation from 'src/hooks/useImageTransformation';

import Image from 'src/components/image';

export default function ImageGrid({ groupDetail }) {
  const translatedText1 = useTranslatedText(groupDetail?.images[0]?.alt_text);
  const transformedImage1 = useImageTransformation(groupDetail?.images[0]?.url, 'w_1000', true);

  const translatedText2 = useTranslatedText(groupDetail?.images[1]?.alt_text);
  const transformedImage2 = useImageTransformation(groupDetail?.images[1]?.url, 'w_1000', true);

  const translatedText3 = useTranslatedText(groupDetail?.images[2]?.alt_text);
  const transformedImage3 = useImageTransformation(groupDetail?.images[2]?.url, 'w_1000', true);

  const translatedText4 = useTranslatedText(groupDetail?.images[3]?.alt_text);
  const transformedImage4 = useImageTransformation(groupDetail?.images[3]?.url, 'w_1000', true);

  const translatedText5 = useTranslatedText(groupDetail?.images[4]?.alt_text);
  const transformedImage5 = useImageTransformation(groupDetail?.images[4]?.url, 'w_1000', true);

  const translatedText6 = useTranslatedText(groupDetail?.images[5]?.alt_text);
  const transformedImage6 = useImageTransformation(groupDetail?.images[5]?.url, 'w_1000', true);

  return (
    <Grid item container spacing={2}>
      <Grid item md={3} sm={6} xs={6}>
        <Image
          src={transformedImage1}
          alt={translatedText1}
          sx={{}}
          imageStyle={{
            aspectRatio: 0.49 / 1,
            objectFit: 'cover',
            borderRadius: '15px',
            cursor: 'pointer',
            height: '100%',
          }}
        />
      </Grid>
      <Grid md={3} sm={6} xs={6} item display="flex" flexDirection="column" gap={2}>
        <Image
          src={transformedImage2}
          alt={translatedText2}
          sx={{}}
          imageStyle={{
            aspectRatio: 1 / 1,
            objectFit: 'cover',
            borderRadius: '15px',
            cursor: 'pointer',
            height: '100%',
          }}
        />
        <Image
          src={transformedImage3}
          alt={translatedText3}
          sx={{}}
          imageStyle={{
            aspectRatio: 1 / 1,
            objectFit: 'cover',
            borderRadius: '15px',
            cursor: 'pointer',
            height: '100%',
          }}
        />
      </Grid>
      <Grid md={3} sm={6} xs={6} item display="flex" flexDirection="column" gap={2}>
        <Image
          src={transformedImage4}
          alt={translatedText4}
          sx={{}}
          imageStyle={{
            aspectRatio: 1 / 1,
            objectFit: 'cover',
            borderRadius: '15px',
            cursor: 'pointer',
            height: '100%',
          }}
        />

        <Image
          src={transformedImage5}
          alt={translatedText5}
          sx={{}}
          imageStyle={{
            aspectRatio: 1 / 1,
            objectFit: 'cover',
            borderRadius: '15px',
            cursor: 'pointer',
            height: '100%',
          }}
        />
      </Grid>
      <Grid md={3} sm={6} xs={6} item>
        <Image
          src={transformedImage6}
          alt={translatedText6}
          sx={{}}
          imageStyle={{
            aspectRatio: 0.49 / 1,
            objectFit: 'cover',
            borderRadius: '15px',
            cursor: 'pointer',
            height: '100%',
          }}
        />
      </Grid>
    </Grid>
  );
}

ImageGrid.propTypes = {
  groupDetail: PropTypes.any,
};
