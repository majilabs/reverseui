# Text Scramble Effect

An animated text scrambling effect that reveals text character-by-character.

<a href="https://reverseui.com/components/text-scramble-effect"><img src="https://cdn.reverseui.com/thumbnails/text-scramble-effect.jpg" alt="Text Scramble Effect" width="480"></a>

[See it live](https://reverseui.com/components/text-scramble-effect)

## Install

**Tailwind**: copy [`TextScrambleEffect`](../packages/react-tailwind/src/components/TextScrambleEffect) into your project. It has no dependencies beyond React.

**MUI System**: copy [`TextScrambleEffect`](../packages/react/src/components/TextScrambleEffect) into your project. It has no dependencies beyond React.

## Example

```jsx
import TextScrambleEffect from '@/components/TextScrambleEffect';

<TextScrambleEffect 
  text='postgresql://example@ep-938132.eu-central-1.aws.neon.tech/primary' 
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` |  | The text to reveal after the scrambling animation |
