'use client';

import dynamic from 'next/dynamic';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Stack } from '@mui/system';
import DescriptionIcon from '@mui/icons-material/Description';
import { Box, Card, Divider, Pagination, Typography, paginationClasses } from '@mui/material';

import { paths } from 'src/routes/paths';

import useLocalizedText from 'src/hooks/useLocalizedText';
import { useScreenWidth } from 'src/hooks/useScreenWidth';

import { colors } from 'src/utils/colors';
import { fDate } from 'src/utils/format-time';

import { getOrderState } from 'src/server/selectors/selector';
import { fetchAllOrder } from 'src/server/slice/cartOrderSlice';

const OspLink = dynamic(() => import('src/components/link/osp-link'), { ssr: false });

const Searchbar = dynamic(() => import('src/sections/myAccount/order/searchbar'), { ssr: false });
const OrderItemsCarousel = dynamic(
  () => import('src/sections/myAccount/order/order-items-carousel'),
  { ssr: false }
);

// ----------------------------------------------------------------------

// export const metadata = {
//   title: 'My-Account-Order',
// };
export default function MyAccountOrderList() {
  const [search, setSearch] = useState('');
  const { isMobile } = useScreenWidth();
  const dispatch = useDispatch();
  const { orders } = useSelector(getOrderState);

  const orderList = orders?.orders;
  const totalOrder = orders?.total;
  const limit = 5;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(totalOrder / limit);

  const getText = useLocalizedText();
  useEffect(() => {
    const credentials = {
      page: currentPage,
      search,
      limit,
      state: {
        filter_data: {
          is_deleted: false,
        },
        sort_data: {
          createdAt: -1,
        },
      },
    };
    dispatch(fetchAllOrder(credentials));
  }, [currentPage, dispatch, search]);

  const empty = !orderList?.length;

  return (
    <Stack>
      <Stack
        sx={{
          flexGrow: 1,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Searchbar search={search} setSearch={setSearch} />
      </Stack>
      {empty ? (
        <Card
          sx={{
            minHeight: '340px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mt: 3,
          }}
        >
          <OspLink href={paths.public.products}>
            <Typography variant="body1" textAlign="center">
              {getText('nothing_here!_why_don’t_we_go_for_some')}
              <Typography
                variant="body1"
                component="span"
                color={colors.themeSecondary}
                sx={{ ml: 0.5 }}
              >
                {getText('shopping')}
              </Typography>
            </Typography>
          </OspLink>
        </Card>
      ) : (
        <>
          <Card sx={{ p: 2, mt: 2 }}>
            {orderList?.map((orderItem, index) => (
              <React.Fragment key={orderItem?.uid || index}>
                <Stack
                  direction={isMobile ? 'column' : 'row'}
                  justifyContent="space-between"
                  alignItems="center"
                  mb={2}
                >
                  <Stack width="100%" direction="row" alignItems={isMobile && 'start'}>
                    <Box>
                      <Typography variant="body2" fontWeight="bold">
                        {getText('order_id')}: {orderItem?.order_id}
                      </Typography>
                      {/* <Typography
                        display="flex"
                        alignItems="center"
                        variant="caption"
                        fontSize={12}
                        textAlign="center"
                        sx={{ fontWeight: 500 }}
                      >
                        {fDateTime(orderItem?.createdAt)}
                      </Typography> */}
                    </Box>
                    <Divider orientation="vertical" flexItem sx={{ mx: 2 }} />
                    {/* {orderItem?.estimated_delivery_date && (
                      <>
                        <Typography variant="body2" sx={{ color:colors.themePrimary }}>
                          {getText('delivery_by')} :
                          <Typography variant="body2" component="span" sx={{ fontWeight: 'bold' }}>
                            {fDate(orderItem?.estimated_delivery_date)}
                          </Typography>
                        </Typography>{' '}
                      </>
                    )} */}
                    {orderItem?.delivered_at ? (
                      <>
                        <Typography variant="body2" sx={{ color: '#30AE4A' }}>
                          {getText('delivered_on')} :
                          <Typography component="span" variant="body2" sx={{ fontWeight: 'bold' }}>
                            {fDate(orderItem?.delivered_at)}
                          </Typography>
                        </Typography>{' '}
                      </>
                    ) : (
                      <>
                        {orderItem?.estimated_delivery_date && (
                          <Typography variant="body2" sx={{ color: colors.themePrimary }}>
                            {getText('delivery_by')} :
                            <Typography
                              variant="body2"
                              component="span"
                              sx={{ fontWeight: 'bold' }}
                            >
                              {fDate(orderItem?.estimated_delivery_date)}
                            </Typography>
                          </Typography>
                        )}
                      </>
                    )}
                  </Stack>
                  <Stack width="100%" alignItems="end" mt={isMobile && 2}>
                    <OspLink
                      sx={{ '&:hover': { textDecoration: 'none' }, color: 'black' }}
                      key={paths.private.my_account.orderView(orderItem?.uid)}
                      href={paths.private.my_account.orderView(orderItem?.uid)}
                    >
                      <Stack
                        border="1px solid #e9e9e9"
                        borderRadius="10px"
                        p={0.5}
                        alignItems="center"
                        justifyContent="center"
                        direction="row"
                        spacing={1}
                        px={1}
                        width="fit-content"
                      >
                        <DescriptionIcon sx={{ fontSize: '17px' }} />
                        <Typography variant="body2"> {getText('view_details')} </Typography>
                      </Stack>
                    </OspLink>
                  </Stack>
                </Stack>
                <OrderItemsCarousel orderData={orderItem?.order_items} />
                {index + 1 !== orderList?.length && (
                  <Divider sx={{ width: '100%', margin: 'auto', mt: isMobile ? 0 : 2, my: 3 }} />
                )}
              </React.Fragment>
            ))}
          </Card>
          {totalOrder > 6 && (
            <Pagination
              onChange={(e, newPage) => setCurrentPage(newPage)}
              count={totalPages || 8}
              page={currentPage}
              sx={{
                my: 4,

                [`& .${paginationClasses.ul}`]: {
                  justifyContent: 'center',
                },
              }}
            />
          )}
        </>
      )}
    </Stack>
  );
}

MyAccountOrderList.propTypes = {};
