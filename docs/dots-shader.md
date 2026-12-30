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
| `opacities` | `number[]` |  | Array of opacity values (between 0 and 1) applied randomly across visible dots. |
| `colors` | `number[][]` |  | An array of RGB color arrays (e.g., [[255,0,0]]) used for coloring the dots. |
| `totalSize` | `number` |  | Distance between the centers of the dots in pixels. Defaults to 3. |
| `dotSize` | `number` |  | The size of each dot in pixels. Defaults to 1. |
| `maxFps` | `number` |  | Maximum frames per second to limit rendering frequency. Defaults to 30. |
