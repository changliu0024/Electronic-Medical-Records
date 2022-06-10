# Generating Documentation

The documentation that you are currently looking at was generated using [Compodoc](https://compodoc.app/). Compodoc should already be installed in the app project, but if needed, you can install Compodoc by running the below command in the application repository on your local machine:

```
ng add @compodoc/compodoc
```

The documentation is stored in the EMR [documentation repository](https://github.com/CS396-398-EMR/calvin-emr.github.io). This repository contains the `docs` directory that hosts the code for the static documentation site.

Other files that are needed for the documentation site are located in the [application repository](https://github.com/CS396-398-EMR/calvin-emr), in the `doc-markdown` and `doc-images` directories. Read more about how the documentation is built in the below sections.

## Building the Documentation Site

The documentation is compiled and deployed with the `deploy-docs.sh` script located in the application repository. This script builds the documentation and deploys it to the documentation repository.

To run the script:
1. Ensure you have `compodoc` installed.
2. Open up the command line.
3. Navigate to the application repo on your local machine.
4. If you are developing on Linux or MacOS, type `chmod +x deploy-docs.sh` into the command line and hit enter. This should allow you to execute the script file.
5. Execute the script as shown below.

Execute the script on Windows:
```
sh deploy-docs.sh
```

Execute the script on Linux and MacOS:
```
./deploy-docs.sh
```

This will start the build process. The script clones the documentation repository to your local machine, copies the documentation files there, and pushes the changes to the remote documentation repo. **You may need to provide your GitHub credentials in order to push to the documentation repo. Use your GitHub username and a temporary (Personal Access Token)[https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token] to authenticate yourself.** 

Once pushed, the site should take anywhere between 5-10 minutes to rebuild. The site is automatically deployed.


## Previewing the Documentation

Before deploying the documentation, it is recommended that you first preview the it on your local machine. You can use npm scripts to compile the documentation manually and view them in a local browser. The scripts are described below: 

- `npm run compodoc:build`: builds (or rebuilds) the static site that contains all documentation. Stores the site's files into a folder named `docs`. Documentation is generated based on (1) JSDoc comments in the source code, (2) Markdown files in the `doc-markdown` directory, and (3) images files in the `doc-images` directory. See below for more information on both directories.

- `npm run compodoc:serve`: serves the generated documentation site on the local machine.

- `npm run compodoc:build-and-serve`: builds and serves the documentation site in sequence.

**Important: If you have changed and built the documentation in a separate branch off `main` and are looking to make a pull request, make sure to delete the `docs` folder from your branch before creating a pull request.** Otherwise, the documentation will be added to the app repo. To prevent this from happening:
1. Delete the `docs` directory from your branch.
2. Create and merge the pull request.
3. Run the `deploy-docs.sh` script to build your new documentation in the documentation repo.



## The Different Directories

### `docs` Directory

This directory is located in the documentation repo.

The static site is served from this directory. This directory and its files are generated each time `npm run compodoc:build` and `npm run compodoc:build-and-serve` are run. The two commands rebuild the documentation site based on the JSDoc comments and tags in the src folder, the Markdown files specified in the `doc-markdown` directory, and the image files specified in the `doc-images` directory. As a result, **do not place any additional files in the `docs` directory**. They will be overwritten the next time the documentation is generated.

If you need to extend the documentation, reference the `doc-markdown` directory section below.

### `doc-markdown` Directory

This is the directory to put all .md files that you wish to include under the *Important* tab in the final static site. This directory contains the *summary.json* file, which specifies which Markdown files to compile and display in the final documentation. All of the .md files listed in *summary.json* should be placed in the `doc-markdown` directory.

You can read more about using the *Additional Documentation* tab [here](https://compodoc.app/guides/tips-and-tricks.html#additional-documentation). In our application, we have changed the name from *Additional Documentation* to *Important* using compiler flags. To see the exact scripts used, locate them in the `package.json` file under the `scripts` field.

### `doc-images` Directory

This directory contains all of the images that are built into the `docs` folder. These images are used by files in the `doc-markdown` directory, such as the data flow diagrams.


