import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Stack } from '@mui/system';
import Container from '@mui/material/Container';
import { Card, Divider, Grid, IconButton, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useResponsive } from 'src/hooks/use-responsive';
import useLocalizedText from 'src/hooks/useLocalizedText';
import { useScreenWidth } from 'src/hooks/useScreenWidth';
import { useLayoutStyle } from 'src/hooks/useLayoutStyle';
import useTranslatedText from 'src/hooks/useTranslatedText';
import useImageTransformation from 'src/hooks/useImageTransformation';

import { colors } from 'src/utils/colors';
import { Helmet } from 'react-helmet-async';

import { fetchSpecialSales } from 'src/server/slice/specialSaleSlice';
import { getBrandState, getSpecialSaleState } from 'src/server/selectors/selector';
import SpecialSaleDefaultImage from 'src/assets/images/specialSale/defaultBannerImage.png';

import Image from 'src/components/image';
import Iconify from 'src/components/iconify';
import OspLink from 'src/components/link/osp-link';
import TextMaxLine from 'src/components/text-max-line';
import { useSettingsContext } from 'src/components/settings';

import { SpecialSaleItemSkeleton } from './special-sale-skeleton';

export default function SpecialSaleListView() {
  const settings = useSettingsContext();
  const dispatch = useDispatch();
  const getText = useLocalizedText();

  const mdDown = useResponsive('down', 'md');
  const { isMobile, screenWidth } = useScreenWidth();
  const rtl = useLayoutStyle();

  const { specialSales, loading } = useSelector(getSpecialSaleState);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      limit: specialSales?.total || 20,
      state: {
        filter_data: {
          // is_deleted: false,
          // is_active: true,
        },
        // sort_data: {
        //   priority: 1,
        // },
      },
    };
    dispatch(fetchSpecialSales(credentials));
  }, [specialSales?.total, dispatch]);

  const SpecialSaleData = specialSales?.specialSales;
  console.log('SpecialSaleData-------------->>', SpecialSaleData);
  const renderSkeleton = (
    <Grid container spacing={2} sx={{ p: 2 }}>
      {[...Array(16)].map((_, index) => (
        <Grid item key={index} xs={4} sm={3} md={3} lg={1.5}>
          <SpecialSaleItemSkeleton />
        </Grid>
      ))}
    </Grid>
  );

  const renderList = (
    <Container
      maxWidth={settings.themeStretch ? false : 'xl'}
      sx={{
        mb: 15,
        my: isMobile ? 2 : 4,
      }}
    >
      <Stack>
        {SpecialSaleData?.map((item, key) => {
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const translatedTitle = useTranslatedText(item?.title);

          return (
            <Stack>
              <OspLink href="" sx={{ '&:hover': { textDecoration: 'none' } }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-end">
                  <Box position="relative">
                    <Typography variant="body1" fontSize={isMobile ? 18 : 20} color="black">
                      {translatedTitle}
                    </Typography>
                    <Box
                      sx={{
                        backgroundColor: colors.themeSecondary,
                        height: 2,
                        width: 150,
                        position: 'absolute',
                        bottom: -9,
                      }}
                    />
                  </Box>

                  {/* {groupDetail?.link && ( */}
                  <Typography
                    variant="body2"
                    display="flex"
                    alignItems="center"
                    gap={2}
                    color="text.disabled"
                  >
                    {getText('view_all')}
                    <IconButton
                      sx={{
                        backgroundColor: colors.themePrimary,
                        borderRadius: '50%',
                        p: isMobile ? '5px' : 0.5,
                        '&:hover': {
                          backgroundColor: colors.themePrimary,
                        },
                      }}
                    >
                      <Iconify
                        icon={`solar:alt-arrow-${rtl ? 'left' : 'right'}-outline`}
                        width={isMobile ? 12 : 20}
                        color="white"
                      />
                    </IconButton>
                  </Typography>
                  {/* )} */}
                </Stack>
                <Divider sx={{ mb: 2, mt: 1 }} />
              </OspLink>
              <ImageComp item={item} isMobile={isMobile} />
            </Stack>
          );
        })}
      </Stack>
    </Container>
  );

  const getMarginTop = () => {
    if (isMobile) return 0;
    if (screenWidth < 900) return 18;
    if (screenWidth < 1200) return 8;
    return 0;
  };

  return (
    <>
      <Box mt={getMarginTop()} className={` ${mdDown ? 'mt-55' : ''}`}>
        <Image
          src={SpecialSaleDefaultImage}
          // alt={BrandAltText}
          alt={getText('special_sale')}
          style={{
            objectFit: 'contain',
            maxWidth: '100%',
            aspectRatio: 1 / 1,
          }}
        />{' '}
      </Box>

      {loading ? renderSkeleton : renderList}
    </>
  );
}
const BrandImages = ({ item }) => {
  const BrandImage = useImageTransformation(item?.logo?.url, 'w_500');
  const BrandAltText = useTranslatedText(item?.logo?.alt_text);
  const TranslatedText = useTranslatedText(item?.name);
  const { isMobile } = useScreenWidth();

  return item?.logo?.url ? (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        // aspectRatio: '1 / 1',
        overflow: 'hidden',
      }}
    >
      <Image
        src={BrandImage}
        alt={BrandAltText}
        style={{
          objectFit: 'contain',
          maxWidth: '100%',
          aspectRatio: 1 / 1,
        }}
      />
    </Box>
  ) : (
    <TextMaxLine
      variant={isMobile ? 'body2' : 'subtitle2'}
      line={2}
      sx={{ fontWeight: 'fontWeightSemiBold' }}
    >
      {TranslatedText}
    </TextMaxLine>
  );
};

BrandImages.propTypes = {
  item: PropTypes.object,
};
const ImageComp = ({ item, isMobile }) => {
  const transformedImage = useImageTransformation(item?.banner_image?.url, 'w_1600', true);
  console.log(item);
  return (
    <>
      <Helmet>
        <link rel="preload" as="image" href={transformedImage} />
      </Helmet>
      <Image
        alt="banner"
        src={transformedImage}
        sx={{}}
        loading="eager"
        imageStyle={{
          height: isMobile ? 'unset' : '550px',
          objectFit: 'cover',
          borderRadius: !isMobile && '15px',
          aspectRatio: isMobile ? 'unset' : '16/9',
        }}
        // priority
      />
    </>
  );
};

ImageComp.propTypes = {
  item: PropTypes.any,
  isMobile: PropTypes.bool,
};
