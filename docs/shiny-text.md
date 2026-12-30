# Shiny Text

An animated text component with a shimmering light sweep effect.

<a href="https://reverseui.com/components/shiny-text"><img src="https://cdn.reverseui.com/thumbnails/shiny-text.jpg" alt="Shiny Text" width="480"></a>

[See it live](https://reverseui.com/components/shiny-text)

## Install

**Tailwind**: copy [`ShinyText`](../packages/react-tailwind/src/components/ShinyText) into your project, then:

```bash
npm install motion
```

**MUI System**: copy [`ShinyText`](../packages/react/src/components/ShinyText) into your project, then:

```bash
npm install @emotion/react @emotion/styled @mui/system motion
```

## Example

```jsx
import ShinyText from '@/components/ShinyText';

<ShinyText 
  text="Components for Modern Web Apps" 
  duration={2}
  delay={1}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` |  | The text content to render. |
| `duration` | `number` | `2` | Duration in seconds. |
| `delay` | `number` | `0` | Delay in seconds between each animation loop. |
