# Like Button

An interactive like button with animated counter and celebratory confetti - great for upvotes and reactions.

<a href="https://reverseui.com/components/like-button"><img src="https://cdn.reverseui.com/thumbnails/like-button.jpg" alt="Like Button" width="480"></a>

[See it live](https://reverseui.com/components/like-button)

## Install

**Tailwind**: copy [`LikeButton`](../packages/react-tailwind/src/components/LikeButton) into your project, then:

```bash
npm install motion
```

**MUI System**: copy [`LikeButton`](../packages/react/src/components/LikeButton) into your project, then:

```bash
npm install @emotion/react @emotion/styled @mui/system motion
```

## Example

```jsx
import LikeButton from '@/components/LikeButton';

<LikeButton count={50} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number` | `0` | How many likes there are without your own. Once it's liked, the button shows one more. |
| `isLiked` | `boolean` | `false` | Indicates if the current user has liked the item. Used to set the initial visual state. |
| `onClick` | `() => void` |  | Optional callback triggered when the button is clicked. |
