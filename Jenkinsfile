pipeline {
  agent {
    docker {
      image 'node:8-alpine'
    }
  }
  stages {
    stage('Dependencies') {
      steps {
        echo 'Installing dependencies'
        sh 'rm -rf ./node_modules'
        sh 'chmod -w ./package-lock.json'
        sh 'npm install'
      }
    }
    stage('Linter') {
      steps {
        echo 'Checking linter'
        sh 'npm run check'
      }
    }
    stage('Unit Tests') {
      steps {
        echo 'Testing'
        sh 'npm run test'
        junit '**/test-results.xml'
      }
    }
    stage('Build') {
      steps {
        echo 'Building'
        sh './node_modules/grunt/bin/grunt ts:server'
        sh './node_modules/typescript/bin/tsc -p .'
      }
    }
    stage('Deploy') {
      steps {
        echo 'Deploying'
      }
    }
  }
}
