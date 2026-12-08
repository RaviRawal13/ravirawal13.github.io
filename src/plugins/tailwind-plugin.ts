import type { Plugin } from '@docusaurus/types';
import tailwindcss from '@tailwindcss/postcss';

export default function tailwindPlugin(): Plugin {
  return {
    name: 'tailwind-postcss-plugin',
    configurePostCss(postcssOptions) {
      postcssOptions.plugins.push(tailwindcss());
      return postcssOptions;
    },
    configureWebpack() {
      return {
        devServer: {
          hot: false,
          liveReload: false,
          client: false,
          webSocketServer: false,
        },
      } as Record<string, unknown>;
    },
  };
}
