"use client";

import Image from "next/image";
import { useState } from "react";
import { Maximize2, MonitorSmartphone } from "lucide-react";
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
	/** On phones, enlarge this part of the screenshot so it can be read. */
	phoneFocus?: "start" | "center";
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
	phoneFocus,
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
			className={cn(
				className,
				onClick && "cursor-zoom-in",
				phoneFocus === "start" && "max-sm:w-[210%] max-sm:max-w-none max-sm:shrink-0",
				phoneFocus === "center" && "max-sm:w-[145%] max-sm:max-w-none max-sm:shrink-0",
			)}
		/>
	);

	if (onClick) {
		return (
			<button
				type="button"
				onClick={onClick}
				aria-label={`Enlarge screenshot: ${alt}`}
				className={cn(
					"relative block w-full min-h-11 text-left cursor-zoom-in active:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus",
					phoneFocus && "max-sm:flex max-sm:aspect-4/3 max-sm:overflow-hidden",
					phoneFocus === "start" && "max-sm:items-start",
					phoneFocus === "center" && "max-sm:items-center max-sm:justify-center",
				)}
			>
				{image}
				{phoneFocus && (
					<span
						aria-hidden="true"
						className="sm:hidden absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-full bg-ink-surface/90 text-text-on-dark px-3 py-1.5 font-label text-label-sm"
					>
						<Maximize2 className="w-3.5 h-3.5" />
						Full screen
					</span>
				)}
			</button>
		);
	}

	return image;
}
