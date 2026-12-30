# X-Ray

An animated X-ray-style content reveal component with scanline effects, interactive mouse tracking, and dual-layer clipping.

<a href="https://reverseui.com/components/x-ray"><img src="https://cdn.reverseui.com/thumbnails/x-ray.jpg" alt="X-Ray" width="480"></a>

[See it live](https://reverseui.com/components/x-ray)

## Install

**Tailwind**: copy [`XRay`](../packages/react-tailwind/src/components/XRay) into your project, then:

```bash
npm install motion
```

**MUI System**: copy [`XRay`](../packages/react/src/components/XRay) into your project, then:

```bash
npm install @emotion/react @emotion/styled @mui/system motion
```

## Example

```jsx
import XRay from '@/components/XRay';

<XRay>
  <div 
    style={{fontSize: 54, fontWeight: 500, letterSpacing:'-2px', lineHeight:1}}
  >
    Security that <br /> scales with you.
  </div>
</XRay>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The content to be revealed through the X-ray scanner effect. |
