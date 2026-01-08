import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import './Difference3DGraphics.css';

export const TechEdgeGraphic = () => {
    const wrapperRef = useRef(null);
    const coreRef = useRef(null);
    const ring1Ref = useRef(null);
    const ring2Ref = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Float animation
            gsap.to(wrapperRef.current, {
                y: -5,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            // Core spin
            gsap.to(coreRef.current, {
                rotationY: "+=360", // Rotate relative
                rotationX: 45, // Keep X tilt
                duration: 6,
                repeat: -1,
                ease: "none"
            });

            // Ring 1 spin
            gsap.to(ring1Ref.current, {
                rotationZ: 360,
                duration: 4,
                repeat: -1,
                ease: "none"
            });

            // Ring 2 spin (reverse)
            gsap.to(ring2Ref.current, {
                rotationZ: -360,
                duration: 7,
                repeat: -1,
                ease: "none",
                force3D: true // Force GPU
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="d3-scene">
            <div className="tech-edge-wrapper" ref={wrapperRef}>
                <div className="tech-ring ring-1" ref={ring1Ref}></div>
                <div className="tech-ring ring-2" ref={ring2Ref}></div>
                <div className="tech-core" ref={coreRef}></div>
            </div>
        </div>
    );
};

export const CompactSolutionGraphic = () => {
    const wrapperRef = useRef(null);
    const cubeRef = useRef(null);
    const innerRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Hover
            gsap.to(wrapperRef.current, {
                y: -10,
                duration: 2.5,
                repeat: -1,
                yoyo: true,
                ease: "power1.inOut"
            });

            // Cube Rotation
            gsap.to(cubeRef.current, {
                rotateY: 360,
                rotateX: -20, // Maintain tilt
                duration: 12,
                repeat: -1,
                ease: "none"
            });

            // Inner Pulse
            gsap.to(innerRef.current, {
                scale: 1.2,
                opacity: 1,
                duration: 1,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="d3-scene">
            <div className="compact-cube-wrapper" ref={wrapperRef}>
                <div className="cube-wrapper-inner" ref={cubeRef} style={{ width: '100%', height: '100%', transformStyle: 'preserve-3d', transform: 'rotateX(-20deg) rotateY(45deg)' }}>
                    <div className="cube-face face-front">dev</div>
                    <div className="cube-face face-back">ops</div>
                    <div className="cube-face face-right">api</div>
                    <div className="cube-face face-left">db</div>
                    <div className="cube-face face-top"></div>
                    <div className="cube-face face-bottom"></div>
                    <div className="cube-inner" ref={innerRef}></div>
                </div>
            </div>
        </div>
    );
};

export const PartnershipGraphic = () => {
    const p1Ref = useRef(null);
    const p2Ref = useRef(null);
    const p3Ref = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1, yoyo: true });

            // Staggered growth using scaleY (performant)
            // Initial state set in CSS or directly via style prop

            tl.to([p1Ref.current, p2Ref.current, p3Ref.current], {
                scaleY: (i) => {
                    if (i === 0) return 2.0; // p1: 30% -> 60%
                    if (i === 1) return 1.5; // p2: 50% -> 75%
                    return 1.3; // p3: 70% -> 91%
                },
                duration: 2,
                stagger: 0.2,
                ease: "sine.inOut",
                force3D: true
            })
                .to([p1Ref.current, p2Ref.current, p3Ref.current], {
                    scaleY: 1, // Return to base scale
                    duration: 2,
                    stagger: 0.2,
                    ease: "sine.inOut"
                });
        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="d3-scene">
            <div className="partnership-wrapper">
                <div className="pillar p1" ref={p1Ref} style={{ height: '30%', transformOrigin: 'bottom' }}>
                    <div className="pillar-top"></div>
                </div>
                <div className="pillar p2" ref={p2Ref} style={{ height: '50%', transformOrigin: 'bottom' }}>
                    <div className="pillar-top"></div>
                </div>
                <div className="pillar p3" ref={p3Ref} style={{ height: '70%', transformOrigin: 'bottom' }}>
                    <div className="pillar-top"></div>
                </div>
            </div>
        </div>
    );
};
