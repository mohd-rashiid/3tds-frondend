import React from 'react';

import MetaHead from 'src/utils/metaHead';

import Searchbar from 'src/layouts/common/searchbar';

function SearchPage() {
  return (
    <>
      <MetaHead />
      <Searchbar isFullPage />
    </>
  );
}

export default SearchPage;
