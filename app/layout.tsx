import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: '퍼즐 게임',
    description: '이미지를 업로드하여 퍼즐을 맞춰보세요!',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ko">
            <body>{children}</body>
        </html>
    );
}
