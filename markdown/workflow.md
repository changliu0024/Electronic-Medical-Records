# Workflow

## Deploying to Firebase Hosting

The Calvin EMR web application is hosted live on Firebase Hosting at https://calvin-emr.web.app. The app is configured with Firebase's GitHub Action feature for continuous deployment. The live site is built and deployed off of the main branch in our GitHub repository. Firebase also generates a live preview site for each pull request that is made. It is recommended to look at the pull request's preview before merging into the main branch, since the live preview shows what the actual site will look like after merging.

After a branch is merged into main, Firebase automatically builds and deploys the updated application.

You can read more about Firebase Hosting [here](https://firebase.google.com/docs/hosting).

## Generating Documentation

The documentation that you are currently looking at was generated using [Compodoc](https://compodoc.app/). All files are located in the "documentation" and "markdown" directories.

### Building the Documentation Site



### "documentation" Directory

This directory and its files are generated each time `npm run compodoc:build` and `npm run compodoc:build-and-serve` are run. The commands rebuild the documentation site based on the JSDoc comments and tags in the src folder. As a result, **do not place any additional files in this directory**. They will be overwritten the next time the documentation is generated.

If you need to extend the documentation, reference the "markdown" directory section below.

### "markdown" Directory

This is the directory to put all .md files that you wish to include under the *Additional Documentation* tab in the final static site. This directory contains the *summary.json* file, which specifies which Markdown files to compile and display in the final documentation. All of the .md files listed in *summary.json* should be placed in the "markdown" directory.

You can read more about using the *Additional Documentation* tab [here](https://compodoc.app/guides/tips-and-tricks.html#additional-documentation).