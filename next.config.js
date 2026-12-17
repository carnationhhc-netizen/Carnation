/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    const wwwHost = [{ type: 'host', value: 'www.carnationhomehealth.com' }]
    return [
      {
        source: '/',
        has: wwwHost,
        destination: 'https://carnationhomehealth.com/',
        statusCode: 301,
      },
      {
        source: '/:path*',
        has: wwwHost,
        destination: 'https://carnationhomehealth.com/:path*',
        statusCode: 301,
      },
    ]
  },
}

module.exports = nextConfig
