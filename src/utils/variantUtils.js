export function findMatchingVariant(variantList, selectedVariant) {
  console.log('input', variantList, selectedVariant);

  // Step 1: Find the productId of the first match
  const firstMatch = selectedVariant?.find((item) => {
    const variationCategory = variantList?.find((variant) => variant?.uid === item?.variationId);

    if (variationCategory) {
      const variationKey = Object.keys(variationCategory)?.find(
        (key) => key !== 'uid' && key !== 'title'
      );
      return variationCategory[variationKey]?.some(
        (variant) => variant?.uid === item?.variantId && variant?.value?.english === item.value
      );
    }
    return false;
  });

  console.log('firstMatch', firstMatch);

  if (!firstMatch) return [];

  const variationCategory = variantList?.find(
    (variant) => variant?.uid === firstMatch?.variationId
  );
  const variationKey = Object.keys(variationCategory)?.find(
    (key) => key !== 'uid' && key !== 'title'
  );
  const matchedVariant = variationCategory[variationKey]?.find(
    (variant) =>
      variant?.uid === firstMatch?.variantId && variant?.value?.english === firstMatch?.value
  );

  console.log('matchedVariant', matchedVariant);

  // if (!matchedVariant) return [];

  const commonProductId = matchedVariant?.productId;

  // Step 2: Filter variantList by commonProductId
  const filteredList = variantList?.map((variant) => {
    const variationKey1 = Object.keys(variant)?.find((key) => key !== 'uid' && key !== 'title');
    return {
      ...variant,
      [variationKey1]: variant[variationKey1]?.filter(
        (item) => item?.productId === commonProductId
      ),
    };
  });

  console.log('filteredList', filteredList);

  // Step 3: Match selectedVariant items against the filtered list
  const matches = selectedVariant?.map((item) => {
    const variationCategory1 = filteredList?.find((variant) => variant?.uid === item?.variationId);
    if (variationCategory1) {
      const variationKey2 = Object.keys(variationCategory1)?.find(
        (key) => key !== 'uid' && key !== 'title'
      );
      const match = variationCategory1[variationKey2]?.find(
        (variant) => variant.uid === item?.variantId && variant?.value?.english === item?.value
      );
      if (match) {
        return {
          ...item,
          productId: commonProductId,
        };
      }
    }
    return null;
  });

  return {
    matches: matches.filter(Boolean),
    filteredList,
  };
}

export function findMatchingVariantOld(variantList, selectedVariant) {
  // console.log(variantList, selectedVariant);

  const matches = selectedVariant.map((item) => {
    const variationCategory = variantList.find((variant) => variant.uid === item.variationId);
    if (variationCategory) {
      const match = variationCategory[item.variation]?.find(
        (variant) => variant.uid === item.variantId && variant.value.english === item.value
      );
      if (match) {
        return {
          ...match,
          variantId: item.variantId,
          variationId: item.variationId,
          variation: item.variation,
          value: item.value,
        };
      }
    }
    return null;
  });

  const validMatches = matches.filter(Boolean);

  if (validMatches.length > 0) {
    const productIds = validMatches.map((match) => match.productId); // Extract product IDs
    const commonProductId = productIds.every((id) => id === productIds[0]) ? productIds[0] : null;

    return commonProductId ? validMatches : [];
  }

  return [];

  //   if (variantList?.length === 0) {
  //     return [];
  //   }

  //   return variantList?.filter((variant) => {
  //     const selectedValues = selectedVariant.reduce((acc, selected) => {
  //       acc[selected.variation] = selected.value;
  //       return acc;
  //     }, {});

  //     return variant.values.some((value) => {
  //       const variantTitle = variant.title.english || variant.title.arabic;
  //       if (
  //         variantTitle &&
  //         selectedValues[variantTitle] &&
  //         selectedValues[variantTitle] === value.value.english
  //       ) {
  //         return true;
  //       }
  //       return false;
  //     });
  //   });
}

export function findMatchingProduct(productList, selectedVariant) {
  // Iterate through the productList
  return productList.filter((product) =>
    selectedVariant.every((selected) => {
      // Find the variation in the product matching the variationId from the selected variant
      const variationKey = `product_variation_value_${selected.variationId.slice(-1)}`;
      const productVariation = product[variationKey];

      // Check if the variation value matches the selected value
      return (
        productVariation &&
        productVariation.value.english === selected.value &&
        productVariation.uid === selected.variantId
      );
    })
  );
}

export const convertToProductVariations = (baseData) => {
  if (!baseData || typeof baseData !== 'object') {
    console.error('Invalid base data provided.');
    return [];
  }

  const productVariations = Object.entries(baseData)
    .filter(([key]) => key.startsWith('product_variation_')) // Filter only variation objects
    .map(([_, variation]) => {
      if (!variation || !variation.title || !variation.uid) {
        console.warn('Skipped invalid variation:', variation);
        return null;
      }

      // Extract values for each variation
      const values = Object.entries(baseData)
        .filter(([key]) => key.startsWith('product_variation_value_')) // Filter only value objects
        .map(([__, value]) => {
          if (!value || !value.uid || !value.value) {
            console.warn('Skipped invalid value:', value);
            return null;
          }

          return {
            uid: value.uid,
            value: value.value,
          };
        })
        .filter((v) => v !== null); // Remove any invalid or null values

      return {
        title: variation.title,
        uid: variation.uid,
        values, // Include the extracted valid values
      };
    })
    .filter((v) => v !== null); // Remove invalid or null variations

  return productVariations;
};

export const transformProductListToDesiredData = (productList) => {
  const map = new Map();

  productList.forEach((product) => {
    Object.keys(product).forEach((key) => {
      if (key.startsWith('product_variation_') && product[key]) {
        const variation = product[key];
        const variationValueKey = key.replace('product_variation_', 'product_variation_value_');
        const variationValue = product[variationValueKey];

        if (variation && variationValue) {
          if (!map.has(variation.uid)) {
            map.set(variation.uid, {
              title: variation.title,
              uid: variation.uid,
              values: [],
            });
          }

          const entry = map.get(variation.uid);
          entry.values.push({
            value: variationValue.value,
            uid: variationValue.uid,
            productId: product.uid,
          });
        }
      }
    });
  });

  const finalData = Array.from(map.values());

  return replaceValuesWithTitleEnglish(finalData);
};

function replaceValuesWithTitleEnglish(arr) {
  return arr.map((obj) => {
    if (obj.title && obj.title.english) {
      obj[obj.title.english] = obj.values;
      delete obj.values;
    }
    return obj;
  });
}
// const productList = [
//   {
//     product_variation_1: {
//       title: { arabic: 'سعة', english: 'Capacity' },
//       uid: '0b9fdda5-62fe-4ba2-ba85-6054dc2977d1',
//     },
//     product_variation_2: {
//       title: { arabic: 'مقاس', english: 'Size' },
//       uid: '2abced28-8224-40b4-b997-a20d30073127',
//     },
//     product_variation_3: {
//       title: { english: 'Colour', arabic: '' },
//       uid: 'b86b46ae-cfd1-4c89-b162-815b3ed0132e',
//     },
//     product_variation_value_1: {
//       value: { arabic: '3لتر', english: '3Liters' },
//       uid: 'b0b3af90-c451-404f-b1f5-63df98f0ac1b',
//     },
//     product_variation_value_2: {
//       value: { arabic: 'صغير', english: 'Small' },
//       uid: '5d7a7b91-80d3-4831-9dd4-63ecd6261505',
//     },
//     product_variation_value_3: {
//       value: { arabic: 'أصفر', english: 'Yellow' },
//       uid: '1d7b2ad6-0803-4ca1-acef-d7e40ed4381c',
//     },
//   },
//   {
//     product_variation_1: {
//       title: { arabic: 'سعة', english: 'Capacity' },
//       uid: '0b9fdda5-62fe-4ba2-ba85-6054dc2977d1',
//     },
//     product_variation_2: {
//       title: { arabic: 'مقاس', english: 'Size' },
//       uid: '2abced28-8224-40b4-b997-a20d30073127',
//     },
//     product_variation_3: {
//       title: { english: 'Colour', arabic: '' },
//       uid: 'b86b46ae-cfd1-4c89-b162-815b3ed0132e',
//     },
//     product_variation_value_1: {
//       uid: 'b0b3af90-c451-404f-b1f5-63df98f0ac1b',
//       value: { arabic: '3لتر', english: '3Liters' },
//     },
//     product_variation_value_2: {
//       uid: '49908071-cc4c-4c9a-855c-022773b491eb',
//       value: { arabic: 'واسطة', english: 'Medium' },
//     },
//     product_variation_value_3: {
//       uid: 'e41aa6ac-f07d-4900-ae57-5ab627135e80',
//       value: { arabic: 'أحمر', english: 'Red' },
//     },
//   },
//   {
//     product_variation_1: {
//       title: { arabic: 'سعة', english: 'Capacity' },
//       uid: '0b9fdda5-62fe-4ba2-ba85-6054dc2977d1',
//     },
//     product_variation_2: {
//       title: { arabic: 'مقاس', english: 'Size' },
//       uid: '2abced28-8224-40b4-b997-a20d30073127',
//     },
//     product_variation_3: {
//       title: { english: 'Colour', arabic: '' },
//       uid: 'b86b46ae-cfd1-4c89-b162-815b3ed0132e',
//     },
//     product_variation_value_1: {
//       uid: 'b0b3af90-c451-404f-b1f5-63df98f0ac1b',
//       value: { arabic: '3لتر', english: '3Liters' },
//     },
//     product_variation_value_2: {
//       uid: '5d7a7b91-80d3-4831-9dd4-63ecd6261505',
//       value: { arabic: 'صغير', english: 'Small' },
//     },
//     product_variation_value_3: {
//       uid: 'e41aa6ac-f07d-4900-ae57-5ab627135e80',
//       value: { arabic: 'أحمر', english: 'Red' },
//     },
//   },
// ];

// const desiredData = [
//   {
//     title: { english: 'Capacity', arabic: 'سعة' },
//     uid: '0b9fdda5-62fe-4ba2-ba85-6054dc2977d1',
//     values: [
//       {
//         value: { english: '4Liters', arabic: '4لتر' },
//         uid: 'b0b3af90-c451-404f-b1f5-63df98f0ac1b',
//         productId: '12312313sdasdasd',
//       },
//     ],
//   },
// ];
