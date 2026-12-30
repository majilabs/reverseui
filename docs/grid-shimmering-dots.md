# Grid Shimmering Dots

A canvas dot grid that reveals with random delays then perpetually shimmers in size.

<a href="https://reverseui.com/components/grid-shimmering-dots"><img src="https://cdn.reverseui.com/thumbnails/grid-shimmering-dots.jpg" alt="Grid Shimmering Dots" width="480"></a>

[See it live](https://reverseui.com/components/grid-shimmering-dots)

## Install

**Tailwind**: copy [`GridShimmeringDots`](../packages/react-tailwind/src/components/GridShimmeringDots) into your project. It has no dependencies beyond React.

**MUI System**: copy [`GridShimmeringDots`](../packages/react/src/components/GridShimmeringDots) into your project, then:

```bash
npm install @emotion/react @emotion/styled @mui/system
```

## Example

```jsx
import GridShimmeringDots from '@/components/GridShimmeringDots';

<GridShimmeringDots
  gap={25}
  dotSize={3.5}
  speed={80}
  opacity={1}
  colors={["#2a2a2a", "#3b3b3b", "#525252"]}
  background="#161616"
  height="100%"
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `gap` | `number` | `25` | Pixel gap between dot cells. Structural — changing this re-builds the grid. |
| `dotSize` | `number` | `3.5` | Maximum square dot size in pixels. |
| `speed` | `number` | `49` | 0–100 shimmer rate. Internally mapped to the per-frame size velocity, with a 0.001 throttle factor. |
| `opacity` | `number` | `1` | Canvas-level opacity multiplier applied over the background. |
| `colors` | `string[]` | `['#2a2a2a', '#3b3b3b', '#525252']` | Color pool sampled per dot at init time. |
| `background` | `string` | `#0a0a0c` | Background color shown behind the dots. |
| `height` | `number \| string` | `100%` | CSS height of the container. Defaults to filling the parent. |
