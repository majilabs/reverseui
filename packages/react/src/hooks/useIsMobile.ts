import { useTheme, useMediaQuery } from '@mui/system';

export default function useIsMobile() {
  const theme = useTheme();
  return useMediaQuery(theme.breakpoints.down('sm'));
}
