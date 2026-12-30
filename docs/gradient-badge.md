# Gradient Badge

A pill-shaped badge with animated gradient text and a soft glowing border.

<a href="https://reverseui.com/components/gradient-badge"><img src="https://cdn.reverseui.com/thumbnails/gradient-badge.jpg" alt="Gradient Badge" width="480"></a>

[See it live](https://reverseui.com/components/gradient-badge)

## Install

**Tailwind**: copy [`GradientBadge`](../packages/react-tailwind/src/components/GradientBadge) into your project. It has no dependencies beyond React.

**MUI System**: copy [`GradientBadge`](../packages/react/src/components/GradientBadge) into your project, then:

```bash
npm install @emotion/react @emotion/styled @mui/system
```

## Example

```jsx
import GradientBadge from '@/components/GradientBadge';

<GradientBadge label="Where the real magic happens" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` |  | Text content to display inside the badge |
