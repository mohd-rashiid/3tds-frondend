import { useSelector } from 'react-redux';

import { getProductDetailsSate } from 'src/server/selectors/selector';

const useProductDetails = () => {
  const { product: serverProduct = {}, variantSummery = {} } = useSelector(getProductDetailsSate);

  const variantProduct = variantSummery?.selected_variant_product
    ? variantSummery?.selected_variant_product
    : {};

  const product = Object.keys({ ...serverProduct, ...variantProduct }).reduce((acc, key) => {
    const serverValue = serverProduct[key];
    const variantValue = variantProduct[key];

    if (Array.isArray(variantValue)) {
      if (variantValue.length > 0) {
        acc[key] = variantValue;
      } else if (Array.isArray(serverValue)) {
        acc[key] = serverValue;
      } else {
        acc[key] = [];
      }
    } else if (typeof variantValue === 'boolean' || typeof serverValue === 'boolean') {
      acc[key] = typeof variantValue === 'boolean' ? variantValue : serverValue;
    } else {
      acc[key] = variantValue || serverValue || null;
    }

    return acc;
  }, {});

  const modifiedVariantData = {
    ...product,
    // do not over-write below fields with main product data
    offer_end_date: variantProduct?.offer_end_date,
    offer_price: variantProduct?.offer_price,
    offer_price_without_tax: variantProduct?.offer_price_without_tax,
    offer_start_date: variantProduct?.offer_start_date,
    order_type: variantProduct?.order_type,
    preorder_advance_amount: variantProduct?.preorder_advance_amount,
    price: variantProduct?.price,
    price_without_tax: variantProduct?.price_without_tax,
    cost: variantProduct?.cost,
    stock: variantProduct?.stock,
    is_active: variantProduct?.is_active,
    is_deleted: variantProduct?.is_deleted,
    max_order_quantity: variantProduct?.max_order_quantity,
    min_order_quantity: variantProduct?.min_order_quantity,
  };

  return serverProduct?.is_variant === false && variantProduct?.uid
    ? modifiedVariantData // final variant data merged some data from the main product
    : serverProduct; // main product;
};

//   const defaultDetails = mainProductDetails || {};

//   console.log(serverProduct?.brands);
//   console.log(defaultDetails?.brands);

//   const product = {
//     ...serverProduct,
//     average_rating: serverProduct?.average_rating || defaultDetails?.average_rating,
//     brands: serverProduct?.brands?.length > 0 ? serverProduct?.brands : defaultDetails?.brands,
//     categories: serverProduct?.categories || defaultDetails?.categories,

//     cost: serverProduct?.cost || defaultDetails?.cost,
//     created_by: serverProduct?.created_by || defaultDetails?.created_by,
//     description: serverProduct?.description || defaultDetails?.description,
//     dimension: serverProduct?.dimension || defaultDetails?.dimension,
//     exchange_policy_note:
//       serverProduct?.exchange_policy_note || defaultDetails?.exchange_policy_note,
//     has_variants: serverProduct?.has_variants || defaultDetails?.has_variants,
//     images: serverProduct?.images || defaultDetails?.images,
//     is_active: serverProduct?.is_active || defaultDetails?.is_active,
//     is_deleted: serverProduct?.is_deleted || defaultDetails?.is_deleted,
//     is_free_delivery_product:
//       serverProduct?.is_free_delivery_product || defaultDetails?.is_free_delivery_product,
//     is_page_attached: serverProduct?.is_page_attached || defaultDetails?.is_page_attached,
//     is_preorder_advance_needed:
//       serverProduct?.is_preorder_advance_needed || defaultDetails?.is_preorder_advance_needed,
//     is_return_viable: serverProduct?.is_return_viable || defaultDetails?.is_return_viable,
//     is_variant: serverProduct?.is_variant || defaultDetails?.is_variant,
//     main_product: serverProduct?.main_product || defaultDetails?.main_product,
//     max_order_quantity: serverProduct?.max_order_quantity || defaultDetails?.max_order_quantity,
//     min_order_quantity: serverProduct?.min_order_quantity || defaultDetails?.min_order_quantity,
//     name: serverProduct?.name || defaultDetails?.name,
//     offer_end_date: serverProduct?.offer_end_date || defaultDetails?.offer_end_date,
//     offer_price: serverProduct?.offer_price || defaultDetails?.offer_price,
//     offer_price_without_tax:
//       serverProduct?.offer_price_without_tax || defaultDetails?.offer_price_without_tax,
//     offer_start_date: serverProduct?.offer_start_date || defaultDetails?.offer_start_date,
//     order_type: serverProduct?.order_type || defaultDetails?.order_type,
//     page: serverProduct?.page || defaultDetails?.page,
//     preorder_advance_amount:
//       serverProduct?.preorder_advance_amount || defaultDetails?.preorder_advance_amount,
//     price: serverProduct?.price || defaultDetails?.price,
//     price_without_tax: serverProduct?.price_without_tax || defaultDetails?.price_without_tax,
//     product_groups: serverProduct?.product_groups || defaultDetails?.product_groups,
//     product_labels: serverProduct?.product_labels || defaultDetails?.product_labels,
//     product_variation_1: serverProduct?.product_variation_1 || defaultDetails?.product_variation_1,
//     product_variation_2: serverProduct?.product_variation_2 || defaultDetails?.product_variation_2,
//     product_variation_3: serverProduct?.product_variation_3 || defaultDetails?.product_variation_3,
//     product_variation_value_1:
//       serverProduct?.product_variation_value_1 || defaultDetails?.product_variation_value_1,
//     product_variation_value_2:
//       serverProduct?.product_variation_value_2 || defaultDetails?.product_variation_value_2,
//     product_variation_value_3:
//       serverProduct?.product_variation_value_3 || defaultDetails?.product_variation_value_3,
//     review_count: serverProduct?.review_count || defaultDetails?.review_count,
//     sap_id: serverProduct?.sap_id || defaultDetails?.sap_id,
//     search_keywords: serverProduct?.search_keywords || defaultDetails?.search_keywords,
//     specifications: serverProduct?.specifications || defaultDetails?.specifications,
//     stock: serverProduct?.stock || defaultDetails?.stock,
//     tax_categories: serverProduct?.tax_categories || defaultDetails?.tax_categories,
//     type: serverProduct?.type || defaultDetails?.type,
//     uid: serverProduct?.uid || defaultDetails?.uid,
//     updated_by: serverProduct?.updated_by || defaultDetails?.updated_by,
//     url: serverProduct?.url || defaultDetails?.url,
//     variation_list: serverProduct?.variation_list || defaultDetails?.variation_list,
//     video_id: serverProduct?.video_id || defaultDetails?.video_id,
//     warranty_note: serverProduct?.warranty_note || defaultDetails?.warranty_note,
//     weight: serverProduct?.weight || defaultDetails?.weight,
//     weight_category: serverProduct?.weight_category || defaultDetails?.weight_category,
//     _id: serverProduct?._id || defaultDetails?._id,
//   };

//   return product || {};
// };

export default useProductDetails;
