import React from 'react';
import PropTypes from 'prop-types';

import { Stack } from '@mui/system';
import CircleIcon from '@mui/icons-material/Circle';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Step, Stepper, StepLabel, Typography, StepConnector } from '@mui/material';

import useLocalizedText from 'src/hooks/useLocalizedText';
import { useScreenWidth } from 'src/hooks/useScreenWidth';

import { fDate } from 'src/utils/format-time';

function OrderTracking({ orderSingleView }) {
  const getText = useLocalizedText();
  const { isMobile } = useScreenWidth();

  const currentStatus = orderSingleView?.order_status;

  const allSteps = {
    PROCESSING: {
      label: 'PROCESSING',
      date: fDate(orderSingleView?.createdAt),
      title: getText('processing'),
    },
    SHIPPED: {
      label: 'SHIPPED',
      date: fDate(orderSingleView?.shipped_at),
      title: getText('shipped'),
    },
    DELIVERED: {
      label: 'DELIVERED',
      date: fDate(orderSingleView?.delivered_at),
      title: getText('delivered'),
    },
    CANCEL_INITIATED: {
      label: 'CANCEL_INITIATED',
      date: fDate(orderSingleView?.cancel_initiated_at),
      title: 'Cancel Initiated',
    },
    CANCELLED: {
      label: 'CANCELLED',
      date: fDate(orderSingleView?.cancelled_at),
      title: getText('cancelled'),
    },
    RETURN_INITIATED: {
      label: 'RETURN_INITIATED',
      date: fDate(orderSingleView?.return_initiated_at),
      title: 'Return Initiated',
    },
    RETURNED: {
      label: 'RETURNED',
      date: fDate(orderSingleView?.returned_at),
      title: getText('returned'),
    },
  };

  // Map of visible step sequences for each status
  const stepSequences = {
    CANCEL_INITIATED: ['PROCESSING', 'CANCEL_INITIATED'],
    CANCELLED: ['PROCESSING', 'CANCELLED'],
    RETURN_INITIATED: ['PROCESSING', 'SHIPPED', 'DELIVERED', 'RETURN_INITIATED'],
    RETURNED: ['PROCESSING', 'SHIPPED', 'DELIVERED', 'RETURN_INITIATED', 'RETURNED'],
    DEFAULT: ['PROCESSING', 'SHIPPED', 'DELIVERED'],
  };

  const visibleSteps = (stepSequences[currentStatus] || stepSequences.DEFAULT).map(
    (key) => allSteps[key]
  );

  const activeStepIndex = visibleSteps.findIndex((step) => step.label === currentStatus);

  const handleTop = (title) => {
    if (isMobile) {
      switch (title) {
        case 'Return Initiated':
        case 'Cancel Initiated':
          return '-50px';

        default:
          return '-35px';
      }
    }
    return '-35px';
  };

  return (
    <Stepper
      alternativeLabel
      activeStep={activeStepIndex}
      connector={<StepConnector />}
      sx={{ width: '100%', my: 5, mt: 10 }}
    >
      {visibleSteps.map((step, index) => (
        <Step key={index} completed={index <= activeStepIndex}>
          <StepLabel
            icon={
              index <= activeStepIndex ? (
                <CheckCircleIcon color="primary" />
              ) : (
                <CircleIcon color="disabled" />
              )
            }
            sx={{
              position: 'relative',
            }}
          >
            <Stack alignItems="center" spacing={0.5}>
              <Typography variant="caption" color="textSecondary">
                {step?.date}
              </Typography>
              <Stack
                sx={{
                  position: 'absolute',
                  top: handleTop(step?.title),
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ fontWeight: activeStepIndex === index ? '500' : '200' }}
                >
                  {step?.title}
                </Typography>
              </Stack>
            </Stack>
          </StepLabel>
        </Step>
      ))}
    </Stepper>
  );
}

export default OrderTracking;

OrderTracking.propTypes = {
  orderSingleView: PropTypes.object.isRequired,
};
