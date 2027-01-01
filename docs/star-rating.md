# Star Rating

An animated star rating component for engaging entry and particle effects on filled stars.

<a href="https://reverseui.com/components/star-rating"><img src="https://cdn.reverseui.com/thumbnails/star-rating.jpg" alt="Star Rating" width="480"></a>

[See it live](https://reverseui.com/components/star-rating)

## Install

**Tailwind**: copy [`StarRating`](../packages/react-tailwind/src/components/StarRating) into your project, then:

```bash
npm install motion
```

**MUI System**: copy [`StarRating`](../packages/react/src/components/StarRating) into your project, then:

```bash
npm install @emotion/react @emotion/styled @mui/system motion
```

## Example

```jsx
import StarRating from '@/components/StarRating';

<StarRating rating={5} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rating` | `number` | `0` | How many stars are filled, from 0 to 5. Decimals round up. |
| `size` | `number` | `16` | The size (in pixels) of each star. |
