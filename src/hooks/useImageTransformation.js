const useImageTransformation = (imgUrl = '', styles = 'w_200') => {
  if (imgUrl?.includes('image/')) {
    const imgUrlArray = imgUrl.split('image/');
    const modifiedUrl = `${imgUrlArray[0]}image/${styles}/${imgUrlArray[1]}`;
    return modifiedUrl || '';
  }

  return imgUrl;
};

export default useImageTransformation;
