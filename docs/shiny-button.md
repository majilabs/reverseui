# Shiny Button

A decorative circular button component with shimmering highlights—ideal for CTAs, badges, or premium feature prompts.

<a href="https://reverseui.com/components/shiny-button"><img src="https://cdn.reverseui.com/thumbnails/shiny-button.jpg" alt="Shiny Button" width="480"></a>

[See it live](https://reverseui.com/components/shiny-button)

## Install

**Tailwind**: copy [`ShinyButton`](../packages/react-tailwind/src/components/ShinyButton) into your project. It has no dependencies beyond React.

**MUI System**: copy [`ShinyButton`](../packages/react/src/components/ShinyButton) into your project, then:

```bash
npm install @emotion/react @emotion/styled @mui/system
```

## Example

```jsx
import ShinyButton from '@/components/ShinyButton';

<ShinyButton> Learn more about Reverse UI </ShinyButton>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | What goes inside the button, such as text or an icon. |
