# Session Requirements — Repo Scaffold (Day 1)

**Session goal:** Create a new GitHub repo with a clean scaffold so a new component can be added in <5 minutes.

**Timebox:** ~20–30 minutes  
**Branching rule:** No direct commits to `main`

---

## Scope (Today Only)
Create:
- Repo + initial branch + PR merge
- Folder structure
- Shell files (empty or minimal)
- Minimal test harness that opens in a browser
- Component templates
- PR template

Out of scope:
- Hosting / GitHub Pages setup
- CI/CD
- Storybook installation (stubs only)
- Building a real component (next session)

---

## Success Criteria (Definition of Done)
- [ ] Repo exists on GitHub: `ui-components-lab`
- [ ] `main` contains scaffold merged via a PR
- [ ] Folder structure matches this document
- [ ] `app/index.html` opens locally and button click updates text
- [ ] Templates exist in `components/_templates/`
- [ ] `.github/PULL_REQUEST_TEMPLATE.md` exists

---

## Folder Structure (Create Exactly This)

```
ui-components-lab/
  README.md
  LICENSE
  .editorconfig
  .gitignore

  docs/
    index.html
    docs.css
    pages/
      component-template.html

  components/
    _templates/
      component.spec.md
      component.readme.md
      component.docs.md
      component.story.mdx

  app/
    index.html
    app.js

  shared/
    tokens.css
    tw-config.js

  .github/
    PULL_REQUEST_TEMPLATE.md
```

---

## Steps

### 1) Create local repo and folders
```bash
mkdir ui-components-lab
cd ui-components-lab
git init

mkdir -p docs/pages components/_templates app shared .github

touch README.md LICENSE .editorconfig .gitignore
touch docs/index.html docs/docs.css docs/pages/component-template.html
touch app/index.html app/app.js
touch shared/tokens.css shared/tw-config.js
touch .github/PULL_REQUEST_TEMPLATE.md
touch components/_templates/component.spec.md
touch components/_templates/component.readme.md
touch components/_templates/component.docs.md
touch components/_templates/component.story.mdx
```

**Checkpoint:** `ls` shows the expected folders and files.

---

### 2) Add minimal “it runs” test harness

Paste into `app/index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>UI Components Lab — Test Harness</title>

  <script src="https://cdn.tailwindcss.com"></script>
  <script src="../shared/tw-config.js"></script>

  <link rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
</head>

<body class="min-h-screen bg-gray-50 text-gray-900">
  <main class="mx-auto max-w-4xl p-6 space-y-4">
    <header class="space-y-1">
      <h1 class="text-2xl font-semibold">UI Components Lab</h1>
      <p class="text-sm text-gray-600">
        Test harness for vanilla JS components (Tailwind + Font Awesome).
      </p>
    </header>

    <section class="rounded-xl border border-gray-200 bg-white p-4">
      <h2 class="text-lg font-semibold mb-2">Smoke test</h2>

      <button id="smokeBtn"
        class="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-3 py-2 text-white hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
        <i class="fa-solid fa-bolt" aria-hidden="true"></i>
        <span>Click me</span>
      </button>

      <p id="smokeOut" class="mt-3 text-sm text-gray-700"></p>
    </section>
  </main>

  <script type="module" src="./app.js"></script>
</body>
</html>
```

Paste into `app/app.js`:

```js
const btn = document.querySelector("#smokeBtn");
const out = document.querySelector("#smokeOut");

btn?.addEventListener("click", () => {
  const t = new Date().toLocaleTimeString();
  out.textContent = `✅ JS wired. Click at ${t}`;
});
```

Paste into `shared/tw-config.js`:

```js
tailwind.config = {
  theme: {
    extend: {}
  }
};
```

**Checkpoint:** Open `app/index.html` in a browser. Click button → message appears.

---

### 3) Add component template stubs
(See file for full template contents — copy/paste as written.)

---

### 4) Add PR template
(See file for PR template contents — copy/paste as written.)

---

### 5) Create first PR and merge

```bash
git checkout -b chore/repo-scaffold
git add .
git commit -m "chore: scaffold repo structure and session templates"
```

Create repo on GitHub (web):
- Name: `ui-components-lab`
- Do not initialize with README

```bash
git remote add origin https://github.com/<YOUR_USERNAME>/ui-components-lab.git
git push -u origin chore/repo-scaffold
```

Open PR → merge → delete branch.

---

## End-of-Session Notes
- Stopped at: 2.54pm
- Next obvious step: 
