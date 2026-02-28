'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { Puzzle } from '@/lib/puzzle';

interface PuzzleGameProps {
    rows?: number;
    columns?: number;
    maxImageWidth?: number;
    maxImageHeight?: number;
    hintsEnabled?: boolean;
    scaleMultiplier?: number;
    imageUrl?: string;
    autoStart?: boolean;
}

export default function PuzzleGame({
    rows = 10,
    columns = 15,
    maxImageWidth = 50,
    maxImageHeight = 75,
    hintsEnabled = true,
    scaleMultiplier = 1,
    imageUrl,
    autoStart = false,
}: PuzzleGameProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const puzzleRef = useRef<Puzzle | null>(null);
    const [imageLoaded, setImageLoaded] = useState(false);
    const [puzzleStarted, setPuzzleStarted] = useState(false);
    const [hints, setHints] = useState(hintsEnabled);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Cleanup on unmount
        return () => {
            if (puzzleRef.current) {
                // Stop animation frame
                puzzleRef.current = null;
            }
        };
    }, []);

    const loadImageFromUrl = useCallback((url: string) => {
        setLoading(true);
        setPuzzleStarted(false);
        puzzleRef.current = null;

        const img = new Image();
        img.crossOrigin = 'anonymous'; // CORS 허용
        
        img.onload = () => {
            if (!canvasRef.current) {
                setLoading(false);
                return;
            }

            try {
                // Create new puzzle instance
                const puzzle = new Puzzle({
                    canvas: canvasRef.current,
                    rows,
                    columns,
                    image: img,
                    maxImageWidth,
                    maxImageHeight,
                    hintsEnabled: hints,
                    scaleMultiplier,
                    solveRandom: false,
                });

                puzzleRef.current = puzzle;
                setImageLoaded(true);
                setLoading(false);

                // Auto start if enabled
                if (autoStart && puzzleRef.current) {
                    setTimeout(() => {
                        if (puzzleRef.current) {
                            try {
                                puzzleRef.current.generatePieces();
                                puzzleRef.current.randomizePieces();
                                puzzleRef.current.draw();
                                setPuzzleStarted(true);
                            } catch (error) {
                                console.error('Error starting puzzle:', error);
                            }
                        }
                    }, 100);
                }
            } catch (error) {
                console.error('Error creating puzzle:', error);
                alert('퍼즐을 생성하는 중 오류가 발생했습니다.');
                setLoading(false);
            }
        };

        img.onerror = () => {
            alert('이미지를 로드하는 중 오류가 발생했습니다.');
            setLoading(false);
        };

        img.src = url;
    }, [rows, columns, maxImageWidth, maxImageHeight, hints, scaleMultiplier, autoStart]);

    // Load image from URL if provided
    useEffect(() => {
        if (imageUrl && canvasRef.current) {
            loadImageFromUrl(imageUrl);
        }
    }, [imageUrl, loadImageFromUrl]);

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        // Reset puzzle state
        setPuzzleStarted(false);
        puzzleRef.current = null;

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                if (!canvasRef.current) return;

                try {
                    // Create new puzzle instance
                    const puzzle = new Puzzle({
                        canvas: canvasRef.current,
                        rows,
                        columns,
                        image: img,
                        maxImageWidth,
                        maxImageHeight,
                        hintsEnabled: hints,
                        scaleMultiplier,
                        solveRandom: false,
                    });

                    puzzleRef.current = puzzle;
                    setImageLoaded(true);
                } catch (error) {
                    console.error('Error creating puzzle:', error);
                    alert('퍼즐을 생성하는 중 오류가 발생했습니다.');
                }
            };
            img.onerror = () => {
                alert('이미지를 로드하는 중 오류가 발생했습니다.');
            };
            img.src = e.target?.result as string;
        };
        reader.readAsDataURL(file);
    };

    const startPuzzle = () => {
        if (!puzzleRef.current || !imageLoaded) return;

        try {
            puzzleRef.current.generatePieces();
            puzzleRef.current.randomizePieces();
            puzzleRef.current.draw();
            setPuzzleStarted(true);
        } catch (error) {
            console.error('Error starting puzzle:', error);
            alert('퍼즐을 시작하는 중 오류가 발생했습니다.');
        }
    };

    const solvePuzzle = () => {
        if (!puzzleRef.current) return;
        puzzleRef.current.solve();
    };

    const toggleHints = () => {
        if (!puzzleRef.current) return;
        const newHints = !hints;
        setHints(newHints);
        puzzleRef.current.toggleHints(newHints);
    };

    const resetPuzzle = () => {
        if (!puzzleRef.current || !imageLoaded) return;

        try {
            puzzleRef.current.generatePieces();
            puzzleRef.current.randomizePieces();
            setPuzzleStarted(true);
        } catch (error) {
            console.error('Error resetting puzzle:', error);
        }
    };

    return (
        <div className="puzzle-container">
            <div className="controls">
                <div className="upload-section">
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        style={{ display: 'none' }}
                        id="image-upload"
                    />
                    <label htmlFor="image-upload" className="upload-button">
                        이미지 업로드
                    </label>
                </div>

                {imageLoaded && (
                    <div className="game-controls">
                        {!puzzleStarted ? (
                            <button onClick={startPuzzle} className="action-button">
                                퍼즐 시작
                            </button>
                        ) : (
                            <>
                                <button onClick={resetPuzzle} className="action-button">
                                    다시 시작
                                </button>
                                <button onClick={solvePuzzle} className="action-button">
                                    자동 해결
                                </button>
                                <button onClick={toggleHints} className="action-button">
                                    {hints ? '힌트 끄기' : '힌트 켜기'}
                                </button>
                            </>
                        )}
                    </div>
                )}
            </div>

            <div className="canvas-wrapper">
                <canvas
                    ref={canvasRef}
                    style={{
                        width: '100%',
                        height: '100vh',
                        display: 'block',
                        cursor: puzzleStarted ? 'grab' : 'default',
                    }}
                />
                {loading && (
                    <div className="placeholder">
                        <p>이미지를 불러오는 중...</p>
                    </div>
                )}
                {!imageLoaded && !loading && (
                    <div className="placeholder">
                        <p>이미지를 업로드하여 퍼즐을 시작하세요</p>
                    </div>
                )}
            </div>
        </div>
    );
}
