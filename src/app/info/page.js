import InfoClient from './InfoClient';

export const metadata = {
  title: '展覽資訊',
  description: '2025 東海工設週展覽時間、地點與聯絡資訊。',
  robots: {
    index: false,
    follow: true,
  },
};

export default function Page() {
  return <InfoClient />;
}
