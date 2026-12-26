"use client";

import Image from "next/image";
import { useState } from "react";
import { MonitorSmartphone } from "lucide-react";
import { cn } from "@/lib/utils";

interface ShowroomImageProps {
	src: string;
	alt: string;
	width: number;
	height: number;
	className?: string;
	preload?: boolean;
	sizes?: string;
	onClick?: () => void;
	fallbackLabel?: string;
}

export function ShowroomImage({
	src,
	alt,
	width,
	height,
	className,
	preload = false,
	sizes,
	onClick,
	fallbackLabel,
}: ShowroomImageProps) {
	const [hasError, setHasError] = useState(false);

	if (hasError) {
		const fallback = (
			<div
				role="img"
				aria-label={alt}
				className={cn(
					"w-full aspect-16/10 bg-linear-to-br from-surface-tint-teal via-surface to-surface-tint-terracotta flex flex-col items-center justify-center gap-3 p-8 text-center border border-border",
					className,
				)}
			>
				<div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
					<MonitorSmartphone className="w-6 h-6" aria-hidden="true" />
				</div>
				<p className="font-headline text-title-md text-text-primary">
					{fallbackLabel || "Nuskha Workspace Preview"}
				</p>
				<p className="font-body text-body-md text-text-secondary max-w-xs">
					{alt}
				</p>
			</div>
		);
		if (onClick) {
			return (
				<button
					type="button"
					onClick={onClick}
					aria-label={`Enlarge screenshot: ${alt}`}
					className="w-full min-h-11 text-left cursor-zoom-in active:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
				>
					{fallback}
				</button>
			);
		}
		return fallback;
	}

	const image = (
		<Image
			src={src}
			alt={alt}
			width={width}
			height={height}
			preload={preload}
			fetchPriority={preload ? "high" : undefined}
			sizes={sizes}
			onError={() => setHasError(true)}
			className={cn(className, onClick && "cursor-zoom-in")}
		/>
	);

	if (onClick) {
		return (
			<button
				type="button"
				onClick={onClick}
				aria-label={`Enlarge screenshot: ${alt}`}
				className="w-full min-h-11 text-left cursor-zoom-in active:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
			>
				{image}
			</button>
		);
	}

	return image;
}
