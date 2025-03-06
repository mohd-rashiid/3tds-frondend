import { usePaths } from 'src/routes/paths';

import Iconify from 'src/components/iconify';

export const useNavConfig = () => {
  const paths = usePaths();

  return [
    {
      title: 'Home',
      icon: <Iconify icon="solar:home-2-bold-duotone" />,
      path: paths.public.home,
    },
    {
      title: 'Pages',
      path: paths.public.pages,
      icon: <Iconify icon="solar:file-bold-duotone" />,
      children: [
        {
          subheader: 'Other',
          items: [
            { title: 'About us', path: paths.about },
            { title: 'Contact us', path: paths.contact },
            { title: 'FAQs', path: paths.faqs },
            { title: 'Maintenance', path: paths.maintenance },
            { title: 'Coming Soon', path: paths.comingSoon },
          ],
        },
        {
          subheader: 'Concepts',
          items: [
            { title: 'Shop', path: paths.public.products },
            { title: 'Product', path: paths.public.products },
            { title: 'Checkout', path: paths.private.checkout },
          ],
        },
        {
          subheader: 'Error',
          items: [
            { title: 'Page 403', path: paths.page403 },
            { title: 'Page 404', path: paths.page404 },
            { title: 'Page 500', path: paths.page500 },
          ],
        },
      ],
    },
  ];
};
