// vite.config.(ts|js)
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import svg from '@poppanator/sveltekit-svg';

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit(),

svg({
  svgo: true,
  svgoOptions: {
    multipass: true,
    plugins: [
      {
        name: 'preset-default',
        params: {
          overrides: {
            cleanupIds: false,
            removeViewBox: false,
            mergePaths: false
          }
        }
      },
      { name: 'inlineStyles', params: { onlyMatchedOnce: false } },
      { name: 'convertStyleToAttrs' },
      { name: 'moveGroupAttrsToElems' },
      { name: 'convertShapeToPath' },
      { name: 'convertTransform', params: { convertToShorts: true } },
      // the crucial part:
      { name: 'convertPathData', params: { applyTransforms: true, applyTransformsStroked: true } },
      { name: 'collapseGroups' },
      { name: 'prefixIds', active: false }
    ]
  }
})



  ]
});
