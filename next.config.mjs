/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'hebbkx1anhila5yf.public.blob.vercel-storage.com', // ✅ add this
      'res.cloudinary.com', // (keep others you already use)
    ],
  },
};

export default nextConfig;
