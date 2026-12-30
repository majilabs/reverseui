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
