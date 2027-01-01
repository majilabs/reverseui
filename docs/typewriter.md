# Typewriter

A typewriter animation component that reveals text character by character with optional cursor blinking.

<a href="https://reverseui.com/components/typewriter"><img src="https://cdn.reverseui.com/thumbnails/typewriter.jpg" alt="Typewriter" width="480"></a>

[See it live](https://reverseui.com/components/typewriter)

## Install

**Tailwind**: copy [`Typewriter`](../packages/react-tailwind/src/components/Typewriter) into your project, then:

```bash
npm install motion
```

**MUI System**: copy [`Typewriter`](../packages/react/src/components/Typewriter) into your project, then:

```bash
npm install @emotion/react @emotion/styled @mui/system motion
```

## Example

```jsx
import Typewriter from '@/components/Typewriter';

<Typewriter 
  text={"Reverse UI is a collection of premium, ready-to-use animated UI components. It lets developers effortlessly integrate modern, eye-catching animations into their web apps without spending hours on design or motion logic."} 
  speed={20} 
  delay={1000}
  ease={"easeInOut"}
  showCursor
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` |  | The full text string to animate character by character. |
| `speed` | `number` | `30` | Typing speed in milliseconds per character. |
| `delay` | `number` | `0` | Initial delay before typing starts (in milliseconds). |
| `ease` | `Easing` | `easeInOut` | Motion easing function to use for the animation. |
| `showCursor` | `boolean` | `false` | Whether to show a blinking cursor at the end of the text. |
| `onComplete` | `() => void` |  | Callback function that fires once the typing animation completes. |
