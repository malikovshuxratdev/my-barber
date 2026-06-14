import React from 'react';
import { ReactElement, memo } from 'react';
import Svg, { Path } from 'react-native-svg';
import { ActiveIconProps } from '~shared/types/icon';
import { colors } from '~utils';

export const CloseIcon = memo(function HomeIcon({
  active = false,
  activeColor = colors.lightGray,
  color = colors.iconGray,
  size = 24,
  style,
}: ActiveIconProps): ReactElement {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 20 21"
      fill="none"
      style={style}>
      <Path
        d="M15.8332 5.84199L14.6582 4.66699L9.99984 9.32533L5.3415 4.66699L4.1665 5.84199L8.82484 10.5003L4.1665 15.1587L5.3415 16.3337L9.99984 11.6753L14.6582 16.3337L15.8332 15.1587L11.1748 10.5003L15.8332 5.84199Z"
        fill={active ? activeColor : color}
        fill-opacity="0.6"
      />
    </Svg>
  );
});
