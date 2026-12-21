# ModelOps Lab — beginner website + AWS deployment exercise

Hello, this is a beginner-friendly, static website built with plain HTML, CSS, and JavaScript. It looks like a small MLOps dashboard, but it is intentionally a **frontend-only simulation**. It does not train models, call an inference API, create AWS resources, or save data to a database.

## 1. Run it on your computer

You only need Python 3 (often already installed on Linux/macOS).

1. Extract the ZIP file.
2. Open a terminal in the `modelops-starter` folder (the folder containing `index.html`).
3. Run:

   ```bash
   python3 -m http.server 8000
   ```

4. Open this address in your browser: <http://localhost:8000>
5. To stop the local server, return to the terminal and press `Ctrl+C`.

Why use this command? It starts a tiny local web server so the browser loads your files over HTTP. It does **not** publish the site to the internet.

## 2. Put it online with AWS Amplify Hosting

This is the first AWS deployment exercise. Amplify hosts the static files and gives you a public HTTPS URL. Connecting GitHub also gives you a basic continuous-deployment workflow.

### A. Put the website in GitHub

1. Sign in to GitHub and create a new **private** repository named `modelops-lab` (public is also fine for this demo).
2. On your computer, open a terminal in this extracted folder.
3. Run these commands one at a time, replacing the example identity with your own Git name/email:

   ```bash
   git init
   git add .
   git commit -m "Create ModelOps Lab demo website"
   git branch -M main
   git remote add origin https://github.com/YOUR-GITHUB-USERNAME/modelops-lab.git
   git push -u origin main
   ```

   If Git asks you to sign in, follow GitHub's browser sign-in flow. GitHub no longer accepts your account password as the HTTPS Git password; use its browser sign-in or a personal access token.

### B. Deploy from the AWS Console

1. Sign in to the AWS Management Console.
2. Search for **AWS Amplify** in the console search bar.
3. Choose **Deploy an app** (the wording may vary slightly), then choose **GitHub** as the source.
4. Authorize AWS Amplify in GitHub. For least privilege, grant access only to the `modelops-lab` repository if GitHub offers that choice.
5. Select the `modelops-lab` repository and the `main` branch.
6. On the build settings screen, this site needs **no build command**. Set the build output directory to `/` (the repository root), because `index.html` is at the top level. If Amplify pre-fills settings, verify these values before continuing.
7. Choose **Save and deploy**.
8. When the branch status says **Deployed**, open the generated `amplifyapp.com` URL.

You should see the same dashboard you saw at `localhost:8000`, now served over HTTPS.

### C. Test automatic deployment (this is the CI/CD lesson)

1. Open `index.html` on your computer and change a harmless word in the heading.
2. Save the file, then run:

   ```bash
   git add .
   git commit -m "Update dashboard heading"
   git push
   ```

3. Open your Amplify app in AWS and watch the new deployment start. Once it finishes, refresh your website. The change should appear without manually uploading the files again.

That is the basic CI/CD loop: edit code → commit → push → build/deploy → verify.

## 3. What the pieces mean

- **HTML (`index.html`)**: the structure and content of the page.
- **CSS (`styles.css`)**: the layout, colors, spacing, and responsive design.
- **JavaScript (`app.js`)**: browser-side interactions, such as navigation and the toy sentiment demo.
- **Git**: version control; it records changes to your code.
- **GitHub**: a remote place to store your Git repository.
- **AWS Amplify Hosting**: publishes the website and can redeploy it after Git pushes.
- **Static website**: files are sent to the browser; there is no application server or database in this exercise.

## 4. Important cost and security habits

- Review current AWS pricing and your account's Free Tier/credits before deploying. AWS services can incur charges based on build minutes, storage, and data transfer.
- Create an AWS Budget alert before experimenting with more services. A budget alert is a warning, not a hard spending cap.
- Do not put passwords, API keys, AWS credentials, private data, or secrets in HTML, CSS, JavaScript, or a Git repository. Anything shipped to a browser can be inspected by visitors.
- When finished, delete the Amplify app if you no longer need it. Deleting the app takes the hosted website offline. Check the AWS console for any other resources you created during practice.

## 5. What to learn next for MLOps

A sensible sequence after this website is:

1. **Web basics:** HTTP, requests/responses, DNS, HTTPS, browser developer tools.
2. **Git + GitHub:** branches, commits, pull requests, merge conflicts.
3. **Linux + networking:** processes, ports, SSH, permissions, logs, DNS, TCP/IP.
4. **Docker:** package a tiny Python API into a container.
5. **Python API:** build a small FastAPI service that serves a model prediction.
6. **AWS fundamentals:** IAM, S3, EC2, ECR, CloudWatch, VPC basics.
7. **MLOps:** MLflow, model registry, CI/CD, model monitoring, drift, rollback.

The next meaningful upgrade to this demo is to replace the fake browser-side prediction with a real Python FastAPI endpoint, containerize it with Docker, and deploy that service separately. Do that only after you understand the static-site exercise.
