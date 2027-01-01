# Cool Badge

A glowing badge component with animated conic borders and customizable color themes, perfect for highlighting statuses or callouts.

<a href="https://reverseui.com/components/cool-badge"><img src="https://cdn.reverseui.com/thumbnails/cool-badge.jpg" alt="Cool Badge" width="480"></a>

[See it live](https://reverseui.com/components/cool-badge)

## Install

**Tailwind**: copy [`CoolBadge`](../packages/react-tailwind/src/components/CoolBadge) into your project. It has no dependencies beyond React.

**MUI System**: copy [`CoolBadge`](../packages/react/src/components/CoolBadge) into your project, then:

```bash
npm install @emotion/react @emotion/styled @mui/system
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `'blue' \| 'green'` | `green` | Sets the badge theme color and gradient style. |
| `label` | `string` |  | Text content displayed inside the badge. |
