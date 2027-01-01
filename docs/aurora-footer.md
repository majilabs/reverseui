# Aurora Footer

A blurred gradient column that rises into view on scroll, with a smooth auto-return when the user lingers past the bottom.

<a href="https://reverseui.com/components/aurora-footer"><img src="https://cdn.reverseui.com/thumbnails/aurora-footer.jpg" alt="Aurora Footer" width="480"></a>

[See it live](https://reverseui.com/components/aurora-footer)

## Install

**Tailwind**: copy [`AuroraFooter`](../packages/react-tailwind/src/components/AuroraFooter) into your project, then:

```bash
npm install motion
```

**MUI System**: copy [`AuroraFooter`](../packages/react/src/components/AuroraFooter) into your project, then:

```bash
npm install @emotion/react @emotion/styled @mui/system motion
```

## Example

```jsx
import AuroraFooter from '@/components/AuroraFooter';

<AuroraFooter />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `colors` | `string[]` | `dia-browser palette` | Array of 8 hex strings used as the linear-gradient stops on each bar. |
| `autoScrollBack` | `boolean` | `true` | When the user scrolls past the reveal threshold and stops, smoothly scroll back up to hide the gradient. |
| `desktopBreakpoint` | `number` | `1000` | Min viewport width (px) at which the auto-scroll-back behavior activates. |
| `scrollContainer` | `RefObject<HTMLElement>` |  | Ref to the element that scrolls. Leave it out when the page itself scrolls. |
| `children` | `ReactNode` | `undefined` | Optional content rendered in a fixed layer above the gradient (e.g. real footer text or links). |
