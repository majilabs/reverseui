# Dots Shader

A canvas shader that renders animated colored dots with customizable opacities, dot sizes and colors.

<a href="https://reverseui.com/components/dots-shader"><img src="https://cdn.reverseui.com/thumbnails/dots-shader.jpg" alt="Dots Shader" width="480"></a>

[See it live](https://reverseui.com/components/dots-shader)

## Install

**Tailwind**: copy [`DotsShader`](../packages/react-tailwind/src/components/DotsShader) into your project. It has no dependencies beyond React.

**MUI System**: copy [`DotsShader`](../packages/react/src/components/DotsShader) into your project. It has no dependencies beyond React.

## Example

```jsx
import DotsShader from '@/components/DotsShader';

<DotsShader  
  colors={[
    [226, 67, 41],
    [252, 109, 38],
    [252, 163, 38, 1],
  ]}
  opacities={[0.4, 0.4, 0.6, 0.6, 0.6, 0.8, 0.8, 0.8, 0.8, 1]}
  totalSize={5}
  dotSize={1} 
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `opacities` | `number[]` | `[0.4,0.4,0.6,0.6,0.6,0.8,0.8,0.8,0.8,1]` | Ten opacities, from 0 to 1. Each dot keeps picking one at random. |
| `colors` | `number[][]` | `[[93,227,255]]` | One to three RGB colors, such as [[255, 0, 0]]. |
| `totalSize` | `number` | `3` | Distance between the centers of the dots, in pixels. |
| `dotSize` | `number` | `1` | Size of each dot, in pixels. |
| `maxFps` | `number` | `30` | Most frames drawn per second. |
