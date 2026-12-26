"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DialogProps {
	open: boolean;
	onClose: () => void;
	label: string;
	className?: string;
	children: ReactNode;
}

/**
 * Native modal dialog. The browser keeps focus inside, closes it on Esc and
 * returns focus to the button that opened it.
 */
export function Dialog({ open, onClose, label, className, children }: DialogProps) {
	const ref = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = ref.current;
		if (!dialog) return;
		if (open && !dialog.open) dialog.showModal();
		if (!open && dialog.open) dialog.close();
	}, [open]);

	return (
		<dialog
			ref={ref}
			aria-label={label}
			onClose={onClose}
			onClick={(event) => {
				// The dialog has no padding, so only the backdrop hits it directly.
				if (event.target === event.currentTarget) onClose();
			}}
			className={cn("site-dialog", className)}
		>
			{open && children}
		</dialog>
	);
}
