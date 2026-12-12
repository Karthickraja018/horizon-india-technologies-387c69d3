/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Manufacturer pages were removed; the home page keeps the manufacturer section.
      { source: '/manufacturers/:path*', destination: '/', permanent: false },
      // Categories and pages from before the regrouping (lib/grouping.ts).
      ...[
        ['hardness-testing', 'testing-machines'],
        ['material-testing', 'testing-machines'],
        ['universal-testing-machines', 'testing-machines/universal-testing-machines'],
        ['impact-testing', 'testing-machines/impact-testing-machines'],
        ['profile-projectors', 'testing-machines/profile-projectors'],
        ['microscopes', 'metallurgical-products'],
      ].map(([from, to]) => ({ source: `/products/${from}`, destination: `/products/${to}`, permanent: true })),
      ...[
        ['utm-accessories', 'testing-machines/universal-testing-machines'],
        ['notch-broaching-machines', 'testing-machines/impact-testing-machines'],
        ['impact-testing-accessories', 'testing-machines/impact-testing-machines'],
        ['portable-hardness-testers', 'ndt-products/leeb-portable-hardness-testers'],
        ['stereo-zoom-microscopes', 'metallurgical-products/stereo-microscopes'],
        ['microscope-accessories', 'metallurgical-products/stereo-microscopes'],
      ].map(([from, to]) => ({ source: `/products/:category/${from}`, destination: `/products/${to}`, permanent: true })),
      // Renamed to leave the manufacturer's name out.
      {
        source: '/products/:category/king-portable-brinell-hardness-tester',
        destination: '/products/:category/portable-brinell-hardness-tester',
        permanent: true,
      },
      {
        source: '/products/:category/trs',
        destination: '/products/:category/rockwell-hardness-testers?variant=trs',
        permanent: true,
      },
      {
        source: '/products/:category/trsn',
        destination: '/products/:category/rockwell-hardness-testers?variant=trsn',
        permanent: true,
      },
      {
        source: '/products/:category/trsn-d',
        destination: '/products/:category/rockwell-hardness-testers?variant=trsn-d',
        permanent: true,
      },
      {
        source: '/products/:category/rasne-ts',
        destination: '/products/:category/touch-screen-rockwell-testers?variant=rasne-ts',
        permanent: true,
      },
      {
        source: '/products/:category/rasnet-ts',
        destination: '/products/:category/touch-screen-rockwell-testers?variant=rasnet-ts',
        permanent: true,
      },
      {
        source: '/products/:category/rasneb-ts',
        destination: '/products/:category/touch-screen-rockwell-testers?variant=rasneb-ts',
        permanent: true,
      },
      {
        source: '/products/:category/trb',
        destination: '/products/:category/rockwell-brinell-combo-systems?variant=trb',
        permanent: true,
      },
      {
        source: '/products/:category/trb-250',
        destination: '/products/:category/rockwell-brinell-combo-systems?variant=trb-250',
        permanent: true,
      },
      {
        source: '/products/:category/trsn-bd',
        destination: '/products/:category/rockwell-brinell-combo-systems?variant=trsn-bd',
        permanent: true,
      },
      {
        source: '/products/:category/trsn-cd',
        destination: '/products/:category/rockwell-brinell-combo-systems?variant=trsn-cd',
        permanent: true,
      },
      {
        source: '/products/:category/trp-1',
        destination: '/products/:category/portable-hardness-testers?variant=trp-1',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
