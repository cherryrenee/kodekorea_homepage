import React, { useEffect, useRef } from 'react';

export function BackgroundEffect() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { alpha: false }); // Optimization: No transparency on main canvas
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        let animationFrameId: number;
        let isVisible = true;

        // 1. Pre-generate Noise Pattern (Cached)
        const noiseCanvas = document.createElement('canvas');
        noiseCanvas.width = 200;
        noiseCanvas.height = 200;
        const noiseCtx = noiseCanvas.getContext('2d');
        if (noiseCtx) {
            const imageData = noiseCtx.createImageData(200, 200);
            const data = imageData.data;
            for (let i = 0; i < data.length; i += 4) {
                const val = Math.random() * 255;
                data[i] = val;
                data[i + 1] = val;
                data[i + 2] = val;
                data[i + 3] = 20; // Low opacity for subtle grain
            }
            noiseCtx.putImageData(imageData, 0, 0);
        }

        // Create pattern once
        const noisePattern = ctx.createPattern(noiseCanvas, 'repeat');

        // 2. Blob Configuration
        // Using approximate relative positions based on user feedback
        // Blue: Left side (-40% roughly)
        // Purple: Right side (+150% roughly)
        const blobs = [
            {
                xBase: -0.1, // Adjusted for Top-Left corner (~60% visible)
                yBase: -0.1,
                rBase: 0.9, // Equalized/Increased size
                colorStart: 'rgba(52, 95, 255, 0.20)',
                colorEnd: 'rgba(52, 95, 255, 0)',
                speed: 0.001,
                phase: 0
            },
            {
                xBase: 1.1, // Adjusted for Bottom-Right corner (~60% visible)
                yBase: 1.1,
                rBase: 0.9, // Same size as Blue
                colorStart: 'rgba(139, 92, 246, 0.20)',
                colorEnd: 'rgba(139, 92, 246, 0)',
                speed: 0.0015,
                phase: 2
            },
        ];

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        window.addEventListener('resize', resize);
        resize();

        let time = 0;

        const animate = () => {
            if (!isVisible) return;

            // Clear Background
            ctx.fillStyle = '#020202';
            ctx.fillRect(0, 0, width, height);

            time += 0.005;

            // Draw Blobs
            // Use 'screen' blend mode for nice light mixing without harsh layers
            ctx.globalCompositeOperation = 'screen';

            blobs.forEach(blob => {
                // Subtle oscillation
                const x = (blob.xBase + Math.sin(time * blob.speed + blob.phase) * 0.05) * width;
                const y = (blob.yBase + Math.cos(time * blob.speed * 0.8 + blob.phase) * 0.05) * height;
                const r = Math.max(width, height) * blob.rBase;

                // Radial Gradient for smooth falloff (No Banding!)
                const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
                gradient.addColorStop(0, blob.colorStart);
                gradient.addColorStop(1, blob.colorEnd);

                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fill();
            });

            // Overlay Noise
            if (noisePattern) {
                ctx.globalCompositeOperation = 'overlay';
                ctx.fillStyle = noisePattern;
                ctx.fillRect(0, 0, width, height);
            }

            // Reset composite
            ctx.globalCompositeOperation = 'source-over';

            animationFrameId = requestAnimationFrame(animate);
        };

        // Visibility Observer (Performance Optimization)
        const observer = new IntersectionObserver(([entry]) => {
            isVisible = entry.isIntersecting;
            if (isVisible && !animationFrameId) {
                animate();
            } else if (!isVisible && animationFrameId) {
                cancelAnimationFrame(animationFrameId);
                // @ts-ignore
                animationFrameId = null;
            }
        });

        if (container) observer.observe(container);

        animate();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
            observer.disconnect();
        };
    }, []);

    return (
        <div ref={containerRef} className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
            <canvas
                ref={canvasRef}
                className="w-full h-full"
            />
        </div>
    );
}
