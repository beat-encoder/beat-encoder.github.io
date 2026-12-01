import { type RefObject, useEffect, useState } from "react";
import { createDisplacementMap, type DisplacementMap } from "../displacement";

export function useDisplacementMap(
	ref: RefObject<HTMLElement | null>,
	enabled: boolean,
	bezel: number,
	shift: number,
) {
	const [map, setMap] = useState<DisplacementMap | null>(null);
	useEffect(() => {
		const element = ref.current;
		if (!enabled || !element) {
			setMap(null);
			return;
		}
		let frame = 0;
		const observer = new ResizeObserver(() => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				const { offsetWidth: w, offsetHeight: h } = element;
				if (w && h) setMap(createDisplacementMap(w, h, bezel, shift));
			});
		});
		observer.observe(element);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	}, [ref, enabled, bezel, shift]);
	return map;
}
