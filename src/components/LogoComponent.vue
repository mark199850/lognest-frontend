<template>
  <svg
    class="logo"
    :width="logoSize.width"
    :height="logoSize.height"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
  >
    <!-- Define gradients for 3D effect -->
    <defs>
      <!-- L-frame gradient - FLAT BUT GLOSSY -->
      <linearGradient id="lFrameGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style="stop-color: #00d4ff; stop-opacity: 1" />
        <stop offset="30%" style="stop-color: #8b5fff; stop-opacity: 1" />
        <stop offset="70%" style="stop-color: #8b5fff; stop-opacity: 0.9" />
        <stop offset="100%" style="stop-color: #ff6b9d; stop-opacity: 0.8" />
      </linearGradient>

      <!-- Main container gradient: blue to purple to pink -->
      <linearGradient
        id="containerGradient"
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop offset="0%" style="stop-color: #00d4ff; stop-opacity: 0.4" />
        <stop offset="50%" style="stop-color: #8b5fff; stop-opacity: 0.3" />
        <stop offset="100%" style="stop-color: #ff6b9d; stop-opacity: 0.2" />
      </linearGradient>

      <!-- Log bars gradient: brighter and more visible -->
      <linearGradient id="logGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style="stop-color: #00d4ff; stop-opacity: 0.8" />
        <stop offset="50%" style="stop-color: #8b5fff; stop-opacity: 0.9" />
        <stop offset="100%" style="stop-color: #ff6b9d; stop-opacity: 0.8" />
      </linearGradient>

      <!-- Status indicator gradient -->
      <linearGradient id="statusGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color: #00d4ff; stop-opacity: 1" />
        <stop offset="100%" style="stop-color: #8b5fff; stop-opacity: 0.9" />
      </linearGradient>

      <filter id="shadow">
        <feDropShadow dx="2" dy="2" stdDeviation="1" flood-opacity="0.2" />
      </filter>

      <filter id="lShadow">
        <feDropShadow dx="1" dy="2" stdDeviation="1.5" flood-opacity="0.2" />
      </filter>

      <!-- Inner glow for glossy effect -->
      <linearGradient id="innerGlow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style="stop-color: #ffffff; stop-opacity: 0.2" />
        <stop offset="50%" style="stop-color: #ffffff; stop-opacity: 0.1" />
        <stop offset="100%" style="stop-color: #ffffff; stop-opacity: 0.2" />
      </linearGradient>
    </defs>

    <!-- L-Frame (positioned around the existing icon) -->
    <!-- Vertical part of L - FLAT BUT GLOSSY -->
    <rect
      x="5"
      y="5"
      width="9"
      height="85"
      fill="url(#lFrameGradient)"
      rx="4"
      filter="url(#lShadow)"
    />

    <!-- Subtle inner glow for vertical part -->
    <rect x="6" y="6" width="7" height="83" fill="url(#innerGlow)" rx="3" />

    <!-- Horizontal part of L - FLAT BUT GLOSSY -->
    <rect
      x="5"
      y="81"
      width="85"
      height="9"
      fill="url(#lFrameGradient)"
      rx="4"
      filter="url(#lShadow)"
    />

    <!-- Subtle inner glow for horizontal part -->
    <rect x="6" y="82" width="83" height="7" fill="url(#innerGlow)" rx="3" />

    <!-- Back panel (creates depth) - MOVED MORE UP AND RIGHT + SMALLER -->
    <rect
      x="26"
      y="14"
      width="60"
      height="60"
      fill="url(#containerGradient)"
      rx="8"
      opacity="0.2"
      transform="translate(3, 3)"
    />

    <!-- Main container with shadow - MOVED MORE UP AND RIGHT + SMALLER -->
    <rect
      x="21"
      y="9"
      width="60"
      height="60"
      fill="url(#containerGradient)"
      stroke="url(#logGradient)"
      stroke-width="2"
      rx="8"
      filter="url(#shadow)"
    />

    <!-- Calendar header - MOVED MORE UP AND RIGHT + SMALLER -->
    <rect
      x="30"
      y="16"
      width="44"
      height="4"
      fill="url(#logGradient)"
      rx="2"
      opacity="0.8"
    />

    <!-- Calendar grid - Week 1 - MOVED MORE UP AND RIGHT + SMALLER -->
    <rect
      x="31"
      y="23"
      width="5"
      height="5"
      fill="url(#logGradient)"
      rx="1"
      opacity="0.7"
    />
    <rect
      x="38"
      y="23"
      width="5"
      height="5"
      fill="url(#statusGradient)"
      rx="1"
      opacity="0.9"
    />
    <rect
      x="45"
      y="23"
      width="5"
      height="5"
      fill="url(#logGradient)"
      rx="1"
      opacity="0.6"
    />
    <rect
      x="52"
      y="23"
      width="5"
      height="5"
      fill="url(#statusGradient)"
      rx="1"
      opacity="0.8"
    />
    <rect
      x="59"
      y="23"
      width="5"
      height="5"
      fill="url(#logGradient)"
      rx="1"
      opacity="0.7"
    />
    <rect
      x="66"
      y="23"
      width="5"
      height="5"
      fill="url(#statusGradient)"
      rx="1"
      opacity="0.5"
    />

    <!-- Calendar grid - Week 2 - MOVED MORE UP AND RIGHT + SMALLER -->
    <rect
      x="31"
      y="30"
      width="5"
      height="5"
      fill="url(#statusGradient)"
      rx="1"
      opacity="0.8"
    />
    <rect
      x="38"
      y="30"
      width="5"
      height="5"
      fill="url(#logGradient)"
      rx="1"
      opacity="0.9"
    />
    <rect
      x="45"
      y="30"
      width="5"
      height="5"
      fill="url(#statusGradient)"
      rx="1"
      opacity="0.7"
    />
    <rect
      x="52"
      y="30"
      width="5"
      height="5"
      fill="url(#logGradient)"
      rx="1"
      opacity="0.6"
    />
    <rect
      x="59"
      y="30"
      width="5"
      height="5"
      fill="url(#statusGradient)"
      rx="1"
      opacity="0.8"
    />
    <rect
      x="66"
      y="30"
      width="5"
      height="5"
      fill="url(#logGradient)"
      rx="1"
      opacity="0.4"
    />

    <!-- Calendar grid - Week 3 - MOVED MORE UP AND RIGHT + SMALLER -->
    <rect
      x="31"
      y="37"
      width="5"
      height="5"
      fill="url(#logGradient)"
      rx="1"
      opacity="0.6"
    />
    <rect
      x="38"
      y="37"
      width="5"
      height="5"
      fill="url(#statusGradient)"
      rx="1"
      opacity="0.9"
    />
    <rect
      x="45"
      y="37"
      width="5"
      height="5"
      fill="url(#logGradient)"
      rx="1"
      opacity="0.8"
    />
    <rect
      x="52"
      y="37"
      width="5"
      height="5"
      fill="url(#statusGradient)"
      rx="1"
      opacity="0.7"
    />
    <rect
      x="59"
      y="37"
      width="5"
      height="5"
      fill="url(#logGradient)"
      rx="1"
      opacity="0.5"
    />
    <rect
      x="66"
      y="37"
      width="5"
      height="5"
      fill="url(#statusGradient)"
      rx="1"
      opacity="0.8"
    />

    <!-- Calendar grid - Week 4 - MOVED MORE UP AND RIGHT + SMALLER -->
    <rect
      x="31"
      y="44"
      width="5"
      height="5"
      fill="url(#statusGradient)"
      rx="1"
      opacity="0.7"
    />
    <rect
      x="38"
      y="44"
      width="5"
      height="5"
      fill="url(#logGradient)"
      rx="1"
      opacity="0.8"
    />
    <rect
      x="45"
      y="44"
      width="5"
      height="5"
      fill="url(#statusGradient)"
      rx="1"
      opacity="0.6"
    />
    <rect
      x="52"
      y="44"
      width="5"
      height="5"
      fill="url(#logGradient)"
      rx="1"
      opacity="0.9"
    />
    <rect
      x="59"
      y="44"
      width="5"
      height="5"
      fill="url(#statusGradient)"
      rx="1"
      opacity="0.4"
    />
    <rect
      x="66"
      y="44"
      width="5"
      height="5"
      fill="url(#logGradient)"
      rx="1"
      opacity="0.7"
    />

    <!-- Calendar grid - Week 5 (partial) - MOVED MORE UP AND RIGHT + SMALLER -->
    <rect
      x="31"
      y="51"
      width="5"
      height="5"
      fill="url(#logGradient)"
      rx="1"
      opacity="0.8"
    />
    <rect
      x="38"
      y="51"
      width="5"
      height="5"
      fill="url(#statusGradient)"
      rx="1"
      opacity="0.6"
    />
    <rect
      x="45"
      y="51"
      width="5"
      height="5"
      fill="url(#logGradient)"
      rx="1"
      opacity="0.7"
    />
    <rect
      x="52"
      y="51"
      width="5"
      height="5"
      fill="url(#statusGradient)"
      rx="1"
      opacity="0.5"
    />

    <!-- Calendar date indicators - MOVED MORE UP AND RIGHT + SMALLER -->
    <circle cx="33.5" cy="25.5" r="0.7" fill="#00D4FF" opacity="1" />
    <circle cx="40.5" cy="25.5" r="0.7" fill="#FF6B9D" opacity="1" />
    <circle cx="47.5" cy="32.5" r="0.7" fill="#8B5FFF" opacity="1" />
    <circle cx="54.5" cy="39.5" r="0.7" fill="#00D4FF" opacity="1" />
    <circle cx="61.5" cy="46.5" r="0.7" fill="#FF6B9D" opacity="1" />
    <circle cx="33.5" cy="53.5" r="0.7" fill="#8B5FFF" opacity="1" />
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface LogoProps {
  size?: "small" | "medium" | "large";
  color?: string;
}

const props = withDefaults(defineProps<LogoProps>(), {
  size: "medium",
  color: "#00D4FF", // Bright cyan-blue instead of dark blue
});

// Define the trendy gradient colors
const gradientColors = {
  start: "#00D4FF", // Bright cyan
  middle: "#8B5FFF", // Purple
  end: "#FF6B9D", // Pink
};

// Computed sizes
const logoSize = computed(() => {
  switch (props.size) {
    case "small":
      return { width: 60, height: 60 };
    case "large":
      return { width: 120, height: 120 };
    default:
      return { width: 100, height: 100 };
  }
});
</script>

<style lang="scss" scoped>
.logo {
  display: block;
  margin: 20px auto;
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));

  &:hover {
    transform: scale(1.05) rotateX(5deg) rotateY(5deg);
    filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.2));

    rect {
      animation: slideIn 0.8s ease-out;
    }

    circle {
      animation: pulse3d 1.5s ease-in-out infinite;
    }
  }
}

@keyframes slideIn {
  0% {
    transform: translateX(-10px);
    opacity: 0.5;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes pulse3d {
  0%,
  100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
}
</style>
