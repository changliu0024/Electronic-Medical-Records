# CalvinEmr

The Calvin University Electronic Medical Record (EMR) aims to reproduce enterprise EMR software at a fraction of the cost for the purpose of educating and training aspiring nurses.

The project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 12.2.6.

## Contributing to the Project

Before you start writing code for the project, please read the *Important* section of this documentation. Each of the *Important* pages details an important aspect about the app: the entire tech stack, the frontend's data flow, and more. Reading these pages will hopefully give you a better sense of how to navigate our app and make changes accordingly.

Additionally, make sure to read up on the section of the EMR you plan to make changes on. For example, if you are looking to change the Nursing Assessment, read the documentation on the Assessment classes (e.g. Genitourinary, Gastrointestinal, etc.) and how they are used to send data to Firestore. The documentation for the classes and functions involved may have important tips on how to use them.

The following section describes how to use the Angular CLI to build, serve, and test the app.

## Environment Set-Up

Before you get started, make sure you have the following installed:
  - [Git](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git)
  - [Node.js and npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm#using-a-node-version-manager-to-install-node-js-and-npm)
  - [Angular CLI](https://angular.io/cli)

**Notes**: 
  - It is strongly recommended to install [nvm](https://github.com/nvm-sh/nvm#installing-and-updating) to manage different versions of Node.js and npm. As of the time of writing, we use Node v14.19.1 (npm v6.14.16).
  - When installing the Angular CLI, you may need to use `sudo npm install -g @angular/cli`.

1. Clone the application repo to your local machine:

```
git clone https://github.com/CS396-398-EMR/calvin-emr.git
```

2. Enter into the `calvin-emr` directory:

```
cd calvin-emr
```

3. Install all npm packages:

```
npm install
```

4. Serve the application!

```
ng serve
```


## The Angular CLI

### Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

### Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

### Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

### Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

### Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

### Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
