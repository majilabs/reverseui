# Social Links

A row of social links where each name pops up a tilted icon on hover while the other links fade back.

<a href="https://reverseui.com/components/social-links"><img src="https://cdn.reverseui.com/thumbnails/social-links.jpg" alt="Social Links" width="480"></a>

[See it live](https://reverseui.com/components/social-links)

## Install

**Tailwind**: copy [`SocialLinks`](../packages/react-tailwind/src/components/SocialLinks) into your project, then:

```bash
npm install motion
```

**MUI System**: copy [`SocialLinks`](../packages/react/src/components/SocialLinks) into your project, then:

```bash
npm install @emotion/react @emotion/styled @mui/system motion
```

## Example

```jsx
import SocialLinks from '@/components/SocialLinks';

<SocialLinks
  links={[
    {
      name: 'dribbble',
      image: 'https://reverseui.com/images/social-links/dribbble.webp',
      href: 'https://dribbble.com',
    },
    {
      name: 'figma',
      image: 'https://reverseui.com/images/social-links/figma.webp',
      href: 'https://figma.com',
    },
    {
      name: 'linkedin',
      image: 'https://reverseui.com/images/social-links/linkedin.webp',
      href: 'https://linkedin.com',
    },
    {
      name: 'twitter',
      image: 'https://reverseui.com/images/social-links/twitter.webp',
      href: 'https://x.com',
    },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `links` | `{ name: string; image: string; href: string }[]` |  | Links to show, left to right. The image pops up above the name on hover. |
| `color` | `string` | `#171717` | Text color. |
| `mutedColor` | `string` | `#d1d0d0` | Color of the other links while one is hovered. |
| `iconSize` | `number` | `34` | Icon width and height in px. |
