#!/bin/bash

echo
echo "Generating documentation for Calvin Nursing EMR..."

# Run the npm script to build the documentation folder using compodoc
compodoc -p tsconfig.doc.json --includes doc-markdown -a doc-images || echo "Error generating docs! Check to make sure you have compodoc installed. Run 'ng add @compodoc/compodoc' to install the dependency."

# Clonse documentation repo to parent directory
cd ..
# git clone https://github.com/CS396-398-EMR/calvin-emr.github.io.git calvin-emr-docs

# Move documentation from project repository to documentation repository on local machine
mv -v calvin-emr/documentation/* calvin-emr-docs

# Delete the documentation folder in the project directory
rm -rf calvin-emr/documentation

# Enter documentation repo
cd calvin-emr-docs

# Push updated documentation to GitHub
git add .
git commit -m "Update documentation"
git push origin main

# Remove the documentation repository from the local machine
cd ..
rm -rf calvin-emr-docs

echo