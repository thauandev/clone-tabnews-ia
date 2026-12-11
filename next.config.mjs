/** @type {import('next').NextConfig} */
const nextConfig = {
  // Os testes usam outra pasta para não disputar o lock com o `npm run dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
