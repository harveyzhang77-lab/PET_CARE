import './globals.css';

export const metadata = {
  title: '泡泡爪印宠物洗护',
  description: '宠物洗护、护理、造型与到店预约单页。',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
