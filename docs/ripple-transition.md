# Ripple Transition

A WebGL ripple wavefront that distorts and crossfades between images on click.

<a href="https://reverseui.com/components/ripple-transition"><img src="https://cdn.reverseui.com/thumbnails/ripple-transition.jpg" alt="Ripple Transition" width="480"></a>

[See it live](https://reverseui.com/components/ripple-transition)

## Install

**Tailwind**: copy [`RippleTransition`](../packages/react-tailwind/src/components/RippleTransition) into your project, then:

```bash
npm install motion
```

**MUI System**: copy [`RippleTransition`](../packages/react/src/components/RippleTransition) into your project, then:

```bash
npm install motion
```

## Example

```jsx
import RippleTransition from '@/components/RippleTransition';

<RippleTransition
  images={[
    "https://reverseui.com/images/ripple-transition/image-1.webp",
    "https://reverseui.com/images/ripple-transition/image-2.webp",
  ]}
  waveSpeed={1.6}
  sigma={0.15}
  waveFreq={5}
  pushAmt={0.145}
  caStrength={0.02}
  glow={0.73}
  noiseWarp={1.0}
  duration={1.4}
  ease="easeInOut"
  pinch={false}
  borderRadius={32}
  background="#141416"
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` | `string[]` | `['https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&q=80', 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200&q=80', 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&q=80']` | Image URLs the ripple cycles through. Each click reveals the next one and loops back to the first at the end. |
| `waveSpeed` | `number` | `1.6` | Radial speed of the wavefront in normalised units. |
| `sigma` | `number` | `0.15` | Gaussian envelope half-width around the wavefront. |
| `waveFreq` | `number` | `5` | Spatial frequency of the ripple cosine packed inside the envelope. |
| `pushAmt` | `number` | `0.145` | Radial UV displacement amplitude at the wavefront peak. |
| `caStrength` | `number` | `0.02` | Chromatic aberration amplitude at the wavefront. |
| `glow` | `number` | `0.73` | Color-dodge glow strength riding on the wavefront band. |
| `noiseWarp` | `number` | `1` | Noise warp magnitude applied to the radial distance field so the wavefront breaks up organically. |
| `duration` | `number` | `1.4` | Duration of one ripple in seconds. |
| `ease` | `Easing` | `easeInOut` | Motion easing for the progress tween. Accepts a named ease or a cubic-bezier tuple. |
| `pinch` | `boolean` | `false` | If true, a quick pinch-in dimple is played at the tap origin before the ripple launches. |
| `borderRadius` | `number` | `32` | CSS border-radius in pixels of the surrounding card. |
| `background` | `string` | `#141416` | Background of the surrounding card, shown briefly while images load. |
