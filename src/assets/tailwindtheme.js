tailwind.config = {
    theme: {
        extend: {
            colors: {
                // azul e laranja vêm do logotipo
                primary: {
                    DEFAULT: '#2a59a1',
                    light: '#3f72c0',
                    dark: '#1b3d73',
                },
                secondary: {
                    DEFAULT: '#f7941d',
                    light: '#ffd9a8',
                },
                sky: '#eef4fb',
                paragraph: {
                    DEFAULT: '#1c2433',
                    light: '#4a5568',
                },
            },
            fontFamily: {
                display: ['Fredoka', 'sans-serif'],
                sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
            },
        },
    },
}
