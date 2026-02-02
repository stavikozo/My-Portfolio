"use client";

import Button from "./Button";
import { useEffect, useState } from "react";
import { FaSignOutAlt } from "react-icons/fa";

type GalleryProps = {
    images: { src: string; alt: string }[];
    videos: { src: string; alt: string }[];
    isOpen: boolean;
    onClose: () => void;
};

export default function Gallery({ images, videos, isOpen, onClose }: GalleryProps) {
    const [selectedImage, setSelectedImage] = useState(null);
    const [selectedVideo, setSelectedVideo] = useState(null);
    const [currentIndex, setCurrentIndex] = useState<number | null>(null);

    const galleryItems = [
        ...images.map((img) => ({ type: "image", ...img })),
        ...videos.map((vid) => ({ type: "video", ...vid }))
    ];

    const goNext = () => {
        setCurrentIndex((prev) => (prev! + 1) % galleryItems.length);
    };
    const goPrev = () => {
        setCurrentIndex((prev) =>
            prev === 0 ? galleryItems.length - 1 : prev! - 1
        );
    };

    useEffect(() => {
        if (currentIndex === null) return;

        const item = galleryItems[currentIndex];

        if (item.type === "image") {
            setSelectedImage(item);
            setSelectedVideo(null);
        } else {
            setSelectedVideo(item);
            setSelectedImage(null);
        }
    }, [currentIndex]);

    if (!isOpen) return null;

    return (
        <>
            <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
                <Button
                    mode="close"
                    onClick={onClose}
                    className="absolute top-8 right-8 text-emerald-500 text-3xl"
                    icon={FaSignOutAlt}
                />

                <div className="relative bg-white p-8 rounded-lg max-w-2xl w-full border border-red-500">
                    <h2 className="flex justify-center items-center m-4 text-2xl font-mono font-[var(--font-code)] font-bold text-[var(--color-regal-blue)]">Gallery</h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {images.map((img, i) => (
                            <div
                                key={i}
                                className="aspect-square overflow-hidden rounded shadow cursor-pointer group"
                                onClick={() => {
                                    setCurrentIndex(i);
                                }}
                            >
                                <img
                                    src={img.src}
                                    alt={img.alt || `Image ${i}`}
                                    className="w-full h-full object-cover transition group-hover:scale-105"
                                />
                            </div>
                        ))}

                        {videos.map((vid, i) => (
                            <div
                                key={i}
                                className="aspect-square overflow-hidden rounded shadow cursor-pointer group"
                                onClick={() => {
                                    setCurrentIndex(images.length + i);
                                }}
                            >
                                <video
                                    src={vid.src}
                                    className="w-full h-full object-cover transition group-hover:scale-105"
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* PREVIEW MODAL */}
            {(selectedImage || selectedVideo) && (
                <div
                    className="p-12 fixed flex items-center justify-center inset-0 bg-black bg-opacity-80 z-[60] overflow-y-auto"
                    onClick={() => {
                        setSelectedImage(null);
                        setSelectedVideo(null);
                        setCurrentIndex(null);
                    }}
                >
                    {/* PREV BUTTON */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            goPrev();
                        }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-4xl"
                    >
                        ‹
                    </button>

                    {/* NEXT BUTTON */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            goNext();
                        }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-4xl"
                    >
                        ›
                    </button>

                    {/* CLOSE BUTTON */}
                    <Button
                        mode="close"
                        onClick={() => {
                            setSelectedImage(null);
                            setSelectedVideo(null);
                            setCurrentIndex(null);
                        }}
                        icon={FaSignOutAlt}
                        className="absolute top-8 right-8 text-emerald-500 text-3xl"
                    />

                    <div
                        className="relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {selectedImage && (
                            <img
                                src={selectedImage.src}
                                alt={selectedImage.alt || "Preview"}
                                className="rounded-xl shadow-xl/30 object-cover"
                            />
                        )}

                        {selectedVideo && (
                            <video
                                src={selectedVideo.src}
                                className="rounded-xl shadow-xl/30"
                                width={900}
                                height={900}
                                autoPlay
                                muted
                                loop
                                playsInline
                            />
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
