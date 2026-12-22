import { icons } from '@iconify-json/carbon'

// Carbon icons as `i-carbon-<name>` classes, bundled so offline builds keep them.
export default () => ({
  rules: [
    [/^i-carbon-([\w-]+)$/, ([, name]: string[]) => {
      const icon = icons.icons[name]
      if (!icon) return
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${icon.body}</svg>`
      return {
        display: 'inline-block',
        width: '1em',
        height: '1em',
        background: 'currentColor',
        mask: `url("data:image/svg+xml,${encodeURIComponent(svg)}") center / contain no-repeat`,
      }
    }],
  ],
})
