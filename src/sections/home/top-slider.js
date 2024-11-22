'use client';

import dynamic from 'next/dynamic';
import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Box from '@mui/material/Box';
import { Stack, Typography } from '@mui/material';
import GridViewIcon from '@mui/icons-material/GridView';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import { useBoolean } from 'src/hooks/use-boolean';
import useLocalizedText from 'src/hooks/useLocalizedText';
import useTranslatedText from 'src/hooks/useTranslatedText';

import { fetchCategoriesByHierarchy } from 'src/server/slice/categorySlice';
import { getSettingsState, getCategoriesState } from 'src/server/selectors/selector';

const AllCategoryDropdownList = dynamic(() => import('./allCategoryList'), { ssr: false });

const OspLink = dynamic(() => import('src/components/link/osp-link'), { ssr: false });

export default function TopSlider() {
  const dispatch = useDispatch();
  const openMenu = useBoolean(false);

  const { categoriesByHierarchy } = useSelector(getCategoriesState);
  const { basicSettings } = useSelector(getSettingsState);

  const nestedCategory = categoriesByHierarchy?.categories;
  const headerData = useTranslatedText(basicSettings?.layout)?.header_titles;

  const getText = useLocalizedText();

  const handleOpenMenu = useCallback(() => {
    openMenu.onTrue();
  }, [openMenu]);

  const handleCloseMenu = useCallback(() => {
    openMenu.onFalse();
  }, [openMenu]);

  useEffect(() => {
    if (openMenu?.value) {
      const credentials = {
        page: 1,
        search: '',
        limit: 10,
        state: {},
      };
      dispatch(fetchCategoriesByHierarchy(credentials));
    }
  }, [dispatch, openMenu?.value]);

  return (
    <Box display="flex" gap={1}>
      <Stack
        position="relative"
        direction="row"
        alignItems="center"
        spacing={0.5}
        // width={400}
        flexShrink={0}
        sx={{ cursor: 'pointer' }}
        onMouseEnter={handleOpenMenu}
        onMouseLeave={handleCloseMenu}
      >
        <GridViewIcon fontSize="small" />
        <Typography variant="subtitle1" fontWeight={700}>
          {getText('All_categories')}
        </Typography>
        {openMenu?.value ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
        {openMenu?.value && (
          <Stack position="absolute" top={33} left={0} zIndex={3} pt={1.5}>
            <AllCategoryDropdownList data={nestedCategory} />
          </Stack>
        )}
      </Stack>
      <Typography fontSize={20}>{' | '}</Typography>
      <Stack direction="row" className="top-slider-tab">
        {headerData?.map((item, key) => (
          <Box
            key={key}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              margin: '0px 20px',
            }}
          >
            {item?.link_type === 'INTERNAL' ? (
              <OspLink href={item?.link || ''} sx={{ '&:hover': { textDecoration: 'none' } }}>
                <Typography whiteSpace="pre" color="black">
                  {item?.title}
                </Typography>
              </OspLink>
            ) : (
              <a
                href={item?.link}
                color="black"
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: 'none', color: 'black' }}
              >
                <Typography whiteSpace="pre">{item?.title}</Typography>
              </a>
            )}
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
