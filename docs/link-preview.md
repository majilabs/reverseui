# Link Preview

A hover-activated link preview component that displays an image tooltip with smooth animated tracking.

<a href="https://reverseui.com/components/link-preview"><img src="https://cdn.reverseui.com/thumbnails/link-preview.jpg" alt="Link Preview" width="480"></a>

[See it live](https://reverseui.com/components/link-preview)

## Install

**Tailwind**: copy [`LinkPreview`](../packages/react-tailwind/src/components/LinkPreview) into your project, then:

```bash
npm install motion
```

**MUI System**: copy [`LinkPreview`](../packages/react/src/components/LinkPreview) into your project, then:

```bash
npm install @emotion/react @emotion/styled @mui/system motion
```

## Example

```jsx
import LinkPreview from '@/components/LinkPreview';

<LinkPreview 
  href="https://pangrampangram.com" 
  imageSrc={'https://reverseui.com/images/bitmap.webp'}
>
  Go to Pangram Foundry
</LinkPreview>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` |  | The URL the link points to. |
| `children` | `ReactNode` |  | The content inside the anchor link. |
| `imageSrc` | `string` |  | The image source for the link preview tooltip. |
| `imageWidth` | `number` | `220` | The width of the preview image in pixels. |
