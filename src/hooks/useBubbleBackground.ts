import { useEffect } from "react";

export default function useBubbleBackground(
  containerId: string,
  enabled: boolean,
  count = 38
) {
  useEffect(() => {
    if (!enabled) {
      return;
    }

    const bubbleContainer = document.getElementById(containerId);
    if (!bubbleContainer) {
      return;
    }

    bubbleContainer.innerHTML = "";

    for (let i = 0; i < count; i += 1) {
      const bubble = document.createElement("div");
      bubble.className = "bubble-item";
      const size = Math.random() * 40 + 10;
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;
      bubble.style.left = `${Math.random() * 100}%`;
      bubble.style.animationDelay = `${Math.random() * 12}s`;
      bubble.style.animationDuration = `${Math.random() * 10 + 8}s`;
      bubbleContainer.appendChild(bubble);
    }
  }, [containerId, count, enabled]);
}
