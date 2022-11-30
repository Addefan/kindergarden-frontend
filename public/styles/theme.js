export default {
    colors: {
        black: '#000',
        white: '#fff',
        blue: '#155fa0',
        darkBlue: '#115590',
        lightBlue: '#bfd4e3',
        lightGray: '#f7f7f7',
        gray: '#838383',
        red: '#D16684',
        yellowF5: '#f5d11b',
        vbBlue: '#99ccff',
        color0: '#474747',
        color1: '#965EBC',
        color2: '#5BA0E3',
        color3: '#f5d11b',
        color4: '#1DB404',
        green: '#1DB404'
    },
    breakpoints: {
        xs: 320,
        sm: 576,
        md: 768,
        lg: 992,
        xl: 1200,
        xxl: 1400,
    },
    up: (breakpoint, vertical = false) => `@media all and (min-${vertical ? 'height' : 'width'}: ${breakpoint + 0.02}px)`,
    down: (breakpoint, vertical = false) => `@media all and (max-${vertical ? 'height' : 'width'}: ${breakpoint}px)`,
    between: (breakpointMin, breakpointMax, vertical = false) =>
        `@media (max-${vertical ? 'height' : 'width'}: ${breakpointMax}px) and (min-${
            vertical ? 'height' : 'width'
        }: ${breakpointMin + 0.02}px)`,
};
