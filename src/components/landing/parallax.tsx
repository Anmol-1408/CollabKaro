'use client';
import React from 'react';
import { cn } from '@/lib/utils';
import Lenis from '@studio-freight/lenis'
import { ZoomParallax } from "@/components/zoom-parallax";
import Image from 'next/image';

function Parallax() {

    React.useEffect(() => {
        const lenis = new Lenis()

        function raf(time: number) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }

        requestAnimationFrame(raf)
    }, [])


    const images = [
        {
            src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1280&h=720&fit=crop&crop=entropy&auto=format&q=80',
            alt: 'Modern architecture building',
        },
        {
            src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1280&h=720&fit=crop&crop=entropy&auto=format&q=80',
            alt: 'Urban cityscape at sunset',
        },
        {
            src: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=800&h=800&fit=crop&crop=entropy&auto=format&q=80',
            alt: 'Abstract geometric pattern',
        },
        {
            src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1280&h=720&fit=crop&crop=entropy&auto=format&q=80',
            alt: 'Mountain landscape',
        },
        {
            src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=800&fit=crop&crop=entropy&auto=format&q=80',
            alt: 'Minimalist design elements',
        },
        {
            src: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1280&h=720&fit=crop&crop=entropy&auto=format&q=80',
            alt: 'Ocean waves and beach',
        },
        {
            src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1280&h=720&fit=crop&crop=entropy&auto=format&q=80',
            alt: 'Forest trees and sunlight',
        },
    ];

    return (
        <>
            <div className="relative w-full">
                <div className="relative flex h-screen items-center justify-between overflow-hidden bg-background">
                    {/* Left side content */}
                    <div className="relative z-10 w-1/2 px-12">
                        <div
                            aria-hidden="true"
                            className={cn(
                                'pointer-events-none absolute -top-1/2 -left-1/4 h-[120vmin] w-[120vmin] rounded-full',
                                'bg-[radial-gradient(ellipse_at_center,--theme(--color-foreground/.1),transparent_50%)]',
                                'blur-[30px]',
                            )}
                        />
                        <h1 className="relative text-5xl font-bold leading-tight">
                            CollabKaro
                        </h1>
                        <p className="relative mt-6 text-lg text-muted-foreground">
                            Your one-stop solution for all your digital needs. We specialize in web development, graphic design, social media marketing, and more. Let’s create something amazing together!
                        </p>
                    </div>

                    {/* Right side image */}
                    <div className="relative w-1/2 h-full">
                        <Image
                            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=900&fit=crop"
                            alt="Modern architecture building"
                            className="h-full w-full object-cover"
                            fill
                            sizes="50vw"
                            unoptimized
                        />
                    </div>
                </div>
                <ZoomParallax images={images} />
            </div>
        </>
    )
}

export default Parallax