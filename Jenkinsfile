pipeline {
agent any

```
stages {

    stage('Clone Repository') {
        steps {
            git 'https://github.com/Evangeline-Gifty/Automated-Node.js-App-Deployment.git'
        }
    }

    stage('Build Frontend Image') {
        steps {
            dir('Frontend') {
                sh 'docker build -t YOUR_DOCKERHUB_USERNAME/frontend:v1 .'
            }
        }
    }

    stage('Build Backend Image') {
        steps {
            dir('Backend') {
                sh 'docker build -t YOUR_DOCKERHUB_USERNAME/backend:v1 .'
            }
        }
    }

    stage('Push Frontend Image') {
        steps {
            sh 'docker push YOUR_DOCKERHUB_USERNAME/frontend:v1'
        }
    }

    stage('Push Backend Image') {
        steps {
            sh 'docker push YOUR_DOCKERHUB_USERNAME/backend:v1'
        }
    }

    stage('Deploy to Kubernetes') {
        steps {
            dir('k8s') {

                sh 'kubectl apply -f secret.yaml'
                sh 'kubectl apply -f configmap.yaml'

                sh 'kubectl apply -f mysql-deployment.yaml'
                sh 'kubectl apply -f mysql-service.yaml'

                sh 'kubectl apply -f backend-deployment.yaml'
                sh 'kubectl apply -f backend-service.yaml'

                sh 'kubectl apply -f frontend-deployment.yaml'
                sh 'kubectl apply -f frontend-service.yaml'
            }
        }
    }

    stage('Verify Deployment') {
        steps {
            sh 'kubectl get deployments'
            sh 'kubectl get pods'
            sh 'kubectl get svc'
        }
    }
}
```

}
