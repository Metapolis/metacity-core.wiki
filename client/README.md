# Angular

## Environment development

### Node and npm

Install and use Node version 8.1.2:
```
$ nvm install 8.1.2
$ nvm use 8.1.2
```

### Install dependencies

Inside the project directory, fix the version of Node.js to be used and install all dependencies:
```bash
$ nvm use 8.1.2
$ npm install
```

### Build and run server

The project is based on the angular-cli tool. Live reloading of the Angular client is available with:
```
$ ng serve --watch true
```
Each modification made on the code will be directly available at http://localhost:4200

### Unit tests

Karma is used inside the project. A command available thanks to the angular cli tool.

```bash
$ ng test --watch true
```
 Open a web browser at http://localhost:9876 to see the state of each test. Live preview is available thanks to the `watch` argument.

### Documentation

To generate a documentation on the project with some nice overview and comprehensive diagrams, do run:
```
$ npm run doc
```
Navigate to http://localhost:1210. The documentation will automatically reload upon modification of the source code.
