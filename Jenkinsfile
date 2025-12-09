pipeline {
    agent any
    tools {
        nodejs 'Node25'
    }
    environment {
        CI = 'true'
    }
    stages {
        stage('Build') {
            steps {
                sh 'npm install'
            }
        }
        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
        stage('Build Production') {
            steps {
                // In a real environment, you would prepare for deployment here.
            }
        }
        stage('Deploy') {
            steps {
                // In a real environment, you would deploy the application here.
                sh 'npm start'
            }
        }
    }
}