import PuzzleGame from '@/components/PuzzleGame';

export const dynamic = 'force-dynamic';

interface HomeProps {
    searchParams: { [key: string]: string | string[] | undefined };
}

async function getImageUrl(id: string): Promise<string | null> {
    try {
        const response = await fetch(`http://localhost:4000/display-ranges/${id}/image-url`);
        if (!response.ok) {
            throw new Error('Failed to fetch image URL');
        }
        const data = await response.json();
        return data.imageUrl || null;
    } catch (error) {
        console.error('Error fetching image URL:', error);
        return null;
    }
}

export default async function Home({ searchParams }: HomeProps) {
    const id = typeof searchParams.id === 'string' ? searchParams.id : undefined;
    let imageUrl: string | undefined = undefined;
    let autoStart = false;

    if (id) {
        const url = await getImageUrl(id);
        if (url) {
            imageUrl = url;
            autoStart = true; // URL로 들어온 경우 자동 시작
        }
    }

    return (
        <main>
            <PuzzleGame
                rows={10}
                columns={15}
                maxImageWidth={50}
                maxImageHeight={75}
                hintsEnabled={true}
                scaleMultiplier={1}
                imageUrl={imageUrl}
                autoStart={autoStart}
            />
        </main>
    );
}
