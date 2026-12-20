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
	priority?: boolean;
	onClick?: () => void;
	fallbackLabel?: string;
}

export function ShowroomImage({
	src,
	alt,
	width,
	height,
	className,
	priority = false,
	onClick,
	fallbackLabel,
}: ShowroomImageProps) {
	const [hasError, setHasError] = useState(false);

	if (hasError) {
		return (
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
	}

	return (
		<Image
			src={src}
			alt={alt}
			width={width}
			height={height}
			priority={priority}
			referrerPolicy="no-referrer"
			onError={() => setHasError(true)}
			onClick={onClick}
			className={cn(className, onClick && "cursor-zoom-in")}
		/>
	);
}
