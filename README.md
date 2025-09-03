# Men's Fashion Hub - PWA Project

This is a Progressive Web App for a Men's Fashion e-commerce site. It is installable on devices and supports offline browsing.

---

## How to Deploy to GitHub Pages

Follow these steps to upload your project to GitHub and publish it as a live website.

### Step 1: Create a GitHub Repository

1.  Go to [GitHub](https://github.com) and log in.
2.  Click the **+** icon in the top-right corner and select **"New repository"**.
3.  Give your repository a name (e.g., `fashion-hub`).
4.  Choose "Public" for visibility.
5.  Click **"Create repository"**.

### Step 2: Upload Your Project Files

You can upload your files using the GitHub web interface or with Git commands. Here's how to do it on the website:

1.  In your new repository, click on the **"Add file"** button and select **"Upload files"**.
2.  Drag and drop all of your project files and folders into the browser window. This includes:
    - `index.html`
    - `base.css`
    - `header.css`
    - `main.css`
    - `components.css`
    - `modals.css`
    - `responsive.css`
    - `script.js`
    - `ui.js`
    - `store.js`
    - `data.js`
    - `manifest.json`
    - `service-worker.js`
    - `README.md`
    - All your `.jpg` and `.png` image files.

3.  Once the files are uploaded, add a commit message (e.g., "Initial project upload") and click **"Commit changes"**.

### Step 3: Enable GitHub Pages

1.  In your repository, click on the **"Settings"** tab.
2.  In the left sidebar, click on **"Pages"**.
3.  Under the "Build and deployment" section, for the **Source**, select **"Deploy from a branch"**.
4.  Under "Branch", select your main branch (usually `main` or `master`) and keep the folder as `/ (root)`.
5.  Click **"Save"**.

### Step 4: Access Your Live Site

GitHub will now build and deploy your website. This might take a few minutes.

- Once it's ready, a green notification bar will appear at the top of the Pages settings with your live site's URL. It will look something like this:
  `https://your-username.github.io/your-repository-name/`
- You can now visit this URL to see your live PWA!

---

**Important Note on File Paths:** All file paths in this project must be relative to work on GitHub Pages. For example, use `script.js` instead of `/script.js`.

A common mistake is in the service worker registration. In your `script.js`, ensure it says:
`navigator.serviceWorker.register('service-worker.js')`
**NOT**
`navigator.serviceWorker.register('/service-worker.js')`

Using a leading slash (`/`) will cause "404 Not Found" errors on GitHub Pages. This applies to all assets (CSS, JS, images)."# zunaid-Fashion-Hub" 
"# zunaid-Fashion-Hub" 
