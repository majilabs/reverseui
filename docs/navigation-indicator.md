# Navigation Indicator

A vertical interactive navigation bar that visually indicates the active item and displays tooltips on hover with smooth animations.

<a href="https://reverseui.com/components/navigation-indicator"><img src="https://cdn.reverseui.com/thumbnails/navigation-indicator.jpg" alt="Navigation Indicator" width="480"></a>

[See it live](https://reverseui.com/components/navigation-indicator)

## Install

**Tailwind**: copy [`NavigationIndicator`](../packages/react-tailwind/src/components/NavigationIndicator) into your project, then:

```bash
npm install motion
```

**MUI System**: copy [`NavigationIndicator`](../packages/react/src/components/NavigationIndicator) into your project, then:

```bash
npm install @emotion/react @emotion/styled @mui/system motion
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `string[]` | `[]` | Array of item labels to be displayed as navigation indicators. |
| `activeIndex` | `number \| null` |  | The index of the currently active navigation item. |
| `onClick` | `(index: number) => void` |  | Callback function called when an indicator is clicked. |
