# Text Blur Reveal

A text animation that reveals words letter by letter out of a blur, with inline images, links and styled text in the same sentence.

<a href="https://reverseui.com/components/text-blur-reveal"><img src="https://cdn.reverseui.com/thumbnails/text-blur-reveal.jpg" alt="Text Blur Reveal" width="480"></a>

[See it live](https://reverseui.com/components/text-blur-reveal)

## Install

**Tailwind**: copy [`TextBlurReveal`](../packages/react-tailwind/src/components/TextBlurReveal) into your project, then:

```bash
npm install motion
```

**MUI System**: copy [`TextBlurReveal`](../packages/react/src/components/TextBlurReveal) into your project, then:

```bash
npm install @emotion/react @emotion/styled @mui/system motion
```

## Example

```jsx
import TextBlurReveal from '@/components/TextBlurReveal';

<TextBlurReveal
  blur={20}
  duration={2000}
  sx={{
    maxWidth: 424,
    fontFamily: 'Instrument Serif',
    fontSize: 40,
    lineHeight: 1.3,
    textAlign: 'center',
    color: '#000',
  }}
>
  Yooo, I'm{' '}
  <Box
    component="img"
    alt="Armedin"
    src="https://pbs.twimg.com/profile_images/1766875360069652480/Z3TVk4W8_200x200.jpg"
    sx={{
      display: 'block',
      width: 60,
      height: 44,
      objectFit: 'cover',
      border: '1px solid rgba(255, 255, 255, .16)',
      borderRadius: '12px',
      filter: 'grayscale(0.75)',
      boxShadow:
        '0 16px 16px -4px #17161514, 0 6px 6px -3px #312f2b0f, 0 4px 4px -2px #312f2b0f, 0 3px 3px -1.5px #312f2b0f, 0 2px 2px -1px #312f2b0f, 0 1px 1px -.5px #312f2b0f, 0 .5px .5px #17161514',
    }}
  />
  {' '}Armedin{' '}
  <Box
    component="span"
    sx={{
      background:
        'linear-gradient(90deg, #5599c5, #7564c2, #c15acb, #e05a89, #e5975a, #d4cb50, #86d271, #56d3a7, #5599c5 92%)',
      backgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    }}
  >
    building <i>reverse ui</i>
  </Box>
  , follow the{' '}
  <Box
    component="span"
    sx={{ color: '#9a9999', borderBottom: '2px dashed #9a9999' }}
  >
    journey
  </Box>
  {' '}on{' '}
  <a href="https://x.com/kukaarmedin" target="_blank">
    <Box
      component="img"
      alt="X"
      src="https://reverseui.com/images/social-links/twitter.webp"
      sx={{ display: 'block', width: 44, height: 44, transform: 'rotate(-4deg)' }}
    />
  </a>
</TextBlurReveal>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | Text is revealed letter by letter; elements such as images are revealed as one piece. |
| `duration` | `number` | `2000` | Time each letter takes, and the time a line's letters are spread over, in ms. |
| `delay` | `number` | `0` | Wait before the first letter, in ms. |
| `blur` | `number` | `20` | Starting blur in px. |
| `animate` | `boolean` | `true` | Text stays hidden until this is true. |
| `as` | `ElementType` | `div` | Element or component to render, for example h1. |
