import { useCallback, useEffect, useRef, useState } from "react";

/** A step's transition must finish before the next scroll can start another. */
const STEP_MS = 650;
/** A pause this long between wheel events means the scroll has ended. */
const GESTURE_GAP_MS = 140;
/** Someone who keeps turning a mouse wheel moves on again after this long. */
const STEADY_WHEEL_MS = 1200;
/** The browser's own scroll glide counts as over after this long without movement. */
const GLIDE_GAP_MS = 250;
const SWIPE_PX = 40;

/**
 * Drives a pinned stage where one scroll gesture moves exactly one step, however
 * hard it is. Leftover momentum is ignored. Scrolling past the first or last step
 * leaves the stage as normal.
 *
 * `trackRef` is the tall outer element and `stageRef` the sticky one inside it.
 */
export function useStepScroll(stepCount: number) {
	const trackRef = useRef<HTMLDivElement>(null);
	const stageRef = useRef<HTMLDivElement>(null);
	const goToRef = useRef<(index: number) => void>(() => {});
	const [activeIndex, setActiveIndex] = useState(0);

	useEffect(() => {
		const track = trackRef.current;
		const stage = stageRef.current;
		if (!track || !stage) return;

		const lastStep = stepCount - 1;
		let index = 0;
		let steppedAt = -Infinity;
		let holdAt: number | null = null;
		let glidedAt = -Infinity;
		let previousY = window.scrollY;
		let wheelAt = -Infinity;
		let wheelSize = 0;
		let isNewGesture = true;
		let touchAt = -Infinity;
		let touchY: number | null = null;

		/** Scroll positions between which the stage is pinned; null when hidden. */
		const getRange = () => {
			const distance = track.offsetHeight - stage.offsetHeight;
			if (distance <= 0) return null;
			const pinnedAt = parseFloat(getComputedStyle(stage).top) || 0;
			const start = Math.round(
				track.getBoundingClientRect().top + window.scrollY - pinnedAt,
			);
			return { start, end: start + distance, distance };
		};
		type Range = NonNullable<ReturnType<typeof getRange>>;

		const show = (next: number) => {
			index = next;
			setActiveIndex(next);
		};

		const stepTo = (next: number, range: Range) => {
			steppedAt = performance.now();
			holdAt = Math.round(range.start + (next / lastStep) * range.distance);
			show(next);
			// The stage is pinned, so the jump itself cannot be seen.
			window.scrollTo({ top: holdAt, behavior: "instant" });
		};

		const isPinned = ({ start, end }: Range) =>
			window.scrollY >= start - 1 && window.scrollY <= end + 1;

		/**
		 * Entering the stage always stops at its nearest end. Returns whether it did.
		 * A wheel event can come before the scroll event that reports the arrival,
		 * so both handlers ask.
		 */
		const stopOnArrival = (cameFrom: number, range: Range) => {
			const y = window.scrollY;
			if (cameFrom < range.start - 1 && y >= range.start - 1) {
				stepTo(0, range);
			} else if (cameFrom > range.end + 1 && y <= range.end + 1) {
				stepTo(lastStep, range);
			} else {
				return false;
			}
			previousY = window.scrollY;
			return true;
		};

		/** Runs before the browser scrolls; also sees wheels outside the stage. */
		const trackWheel = (event: WheelEvent) => {
			const now = performance.now();
			const size = Math.abs(event.deltaY);
			const sinceStep = now - steppedAt;
			isNewGesture =
				sinceStep >= STEP_MS &&
				(now - wheelAt > GESTURE_GAP_MS ||
					// Momentum only fades, so a clear rise is a new push.
					size > wheelSize * 1.5 + 4 ||
					(sinceStep >= STEADY_WHEEL_MS && size >= 50 && size >= wheelSize));
			wheelAt = now;
			wheelSize = size;
			if (isNewGesture) holdAt = null;
		};

		const onWheel = (event: WheelEvent) => {
			if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
			const range = getRange();
			if (!range) return;
			if (stopOnArrival(previousY, range)) {
				if (event.cancelable) event.preventDefault();
				return;
			}
			if (!isPinned(range)) return;

			if (!isNewGesture) {
				// Still the scroll that caused the last step.
				if (holdAt !== null && event.cancelable) event.preventDefault();
				return;
			}
			const next = index + Math.sign(event.deltaY);
			if (next === index || next < 0 || next > lastStep) return;
			if (event.cancelable) event.preventDefault();
			stepTo(next, range);
		};

		const onTouchStart = (event: TouchEvent) => {
			touchY = event.touches.length === 1 ? event.touches[0].clientY : null;
			touchAt = performance.now();
			holdAt = null;
		};

		const onTouchMove = (event: TouchEvent) => {
			touchAt = performance.now();
			const range = getRange();
			if (!range || !isPinned(range)) return;
			if (touchY === null) {
				// This swipe has already moved a step.
				if (holdAt !== null && event.cancelable) event.preventDefault();
				return;
			}
			const moved = touchY - event.touches[0].clientY;
			const next = index + Math.sign(moved);
			if (moved === 0 || next < 0 || next > lastStep) return;
			if (event.cancelable) event.preventDefault();
			if (Math.abs(moved) < SWIPE_PX) return;
			touchY = null;
			stepTo(next, range);
		};

		const onScroll = () => {
			const range = getRange();
			const y = window.scrollY;
			const cameFrom = previousY;
			previousY = y;
			if (!range) return;

			const now = performance.now();
			const isHolding =
				holdAt !== null &&
				(now - steppedAt < STEP_MS ||
					now - wheelAt < GESTURE_GAP_MS ||
					now - glidedAt < GLIDE_GAP_MS);
			if (isHolding && holdAt !== null) {
				if (Math.abs(y - holdAt) > 1) {
					glidedAt = now;
					window.scrollTo({ top: holdAt, behavior: "instant" });
					previousY = holdAt;
				}
				return;
			}
			holdAt = null;

			// Links and the keyboard may pass straight through.
			if (
				now - Math.max(wheelAt, touchAt) < 1000 &&
				stopOnArrival(cameFrom, range)
			) {
				return;
			}

			// Scrollbar, keyboard and links: follow the position.
			const progress = Math.min(1, Math.max(0, (y - range.start) / range.distance));
			show(Math.round(progress * lastStep));
		};

		/** A clicked link or a key press takes over from the last wheel or swipe. */
		const releaseHold = () => {
			wheelAt = touchAt = glidedAt = steppedAt = -Infinity;
			holdAt = null;
		};

		goToRef.current = (next) => {
			const range = getRange();
			if (range) stepTo(next, range);
		};

		onScroll();
		window.addEventListener("wheel", trackWheel, { passive: true, capture: true });
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		window.addEventListener("click", releaseHold, { capture: true });
		window.addEventListener("keydown", releaseHold, { capture: true });
		track.addEventListener("wheel", onWheel, { passive: false });
		window.addEventListener("touchstart", onTouchStart, { passive: true });
		track.addEventListener("touchmove", onTouchMove, { passive: false });
		return () => {
			window.removeEventListener("wheel", trackWheel, { capture: true });
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			window.removeEventListener("click", releaseHold, { capture: true });
			window.removeEventListener("keydown", releaseHold, { capture: true });
			track.removeEventListener("wheel", onWheel);
			window.removeEventListener("touchstart", onTouchStart);
			track.removeEventListener("touchmove", onTouchMove);
		};
	}, [stepCount]);

	const goToStep = useCallback((next: number) => goToRef.current(next), []);

	return { trackRef, stageRef, activeIndex, goToStep };
}
