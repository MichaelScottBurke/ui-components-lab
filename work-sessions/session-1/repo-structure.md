ui-components-lab/
  README.md
  LICENSE
  .editorconfig
  .gitignore

  docs/
    index.html                # your doc-site shell (already exists)
    docs.css
    pages/
      component-template.html # doc page template

  components/
    _templates/
      component.spec.md
      component.readme.md
      component.docs.md
      component.story.mdx
    button/
      button.js
      button.css              # optional (prefer tokens/tw)
      button.stories.mdx
      README.md
      spec.md

  app/
    index.html                # test harness shell
    app.js
    routes.js                 # optional later

  shared/
    tokens.css                # CSS vars (later)
    tw-config.js              # tailwind config (if you use it)
    icons/                    # if you self-host FA subset later

  .github/
    PULL_REQUEST_TEMPLATE.md