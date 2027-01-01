# Dithered Logo

A logo rendered as a dithered dot matrix on canvas, with adjustable grid size, dot scale, gamma, blur and diffusion strength.

<a href="https://reverseui.com/components/dithered-logo"><img src="https://cdn.reverseui.com/thumbnails/dithered-logo.jpg" alt="Dithered Logo" width="480"></a>

[See it live](https://reverseui.com/components/dithered-logo)

## Install

**Tailwind**: copy [`DitheredLogo`](../packages/react-tailwind/src/components/DitheredLogo) into your project. It has no dependencies beyond React.

**MUI System**: copy [`DitheredLogo`](../packages/react/src/components/DitheredLogo) into your project. It has no dependencies beyond React.

## Example

```jsx
import DitheredLogo from '@/components/DitheredLogo';

<DitheredLogo
  imageSrc="https://reverseui.com/images/dithered-logo/logo.svg"
  gridSize={200}
  scale={0.5}
  dotScale={1}
  invert={true}
  cornerRadius={0.2}
  gamma={1.0}
  blur={3.75}
  diffusionStrength={1.0}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `imageSrc` | `string` |  | URL of the logo. A PNG or SVG with a transparent background works best. An image from another domain has to allow cross-origin use. |
| `gridSize` | `number` | `200` | Dots along the longer side of the logo. More dots show more detail. |
| `scale` | `number` | `0.5` | Size of the logo, as a share of the shorter side of the canvas. |
| `dotScale` | `number` | `1` | Size of each dot. Below 1 leaves gaps between them. |
| `invert` | `boolean` | `true` | Draws the dark parts of the logo as black dots. Turn it off to draw the light parts in gray. |
| `cornerRadius` | `number` | `0.2` | Rounds the corners of the image, as a share of its shorter side. Only used with `invert`. |
| `threshold` | `number` | `180` | Brightness a pixel has to pass to count as light, from 0 to 255. |
| `contrast` | `number` | `0` | Contrast added before dithering, from -255 to 255. |
| `gamma` | `number` | `1` | Brightens the midtones above 1 and darkens them below 1. |
| `blur` | `number` | `3.75` | Blur applied to the image first, in pixels. It softens flat shapes into gradients. |
| `diffusionStrength` | `number` | `1` | How much of the rounding error passes on to nearby dots. Lower values look flatter. |
| `serpentine` | `boolean` | `true` | Scans every other row backwards, which avoids diagonal streaks. |
