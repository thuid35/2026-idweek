import GoodsClient from './GoodsClient';

export const metadata = {
  title: '周邊商品',
  description: '2025 東海工設週限量周邊商品。',
  robots: {
    index: false,
    follow: true,
  },
};

export default function Page() {
  return <GoodsClient />;
}
