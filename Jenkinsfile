
pipeline {

    agent any

    tools {
        nodejs 'NodeJS'
    }

    stages {

        stage('Checkout Code') {
            steps {
                echo 'Getting code from GitHub'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Playwright packages'
                bat 'npm ci'
            }
        }

        stage('Install Browsers') {
            steps {
                echo 'Installing Playwright browsers'
                bat 'npx playwright install --with-deps'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                echo 'Executing automation test cases'
                bat 'npx playwright test tests/TestAutomation.spec.ts --project=chromium'
            }
        }
    }

    post {
        always {

            echo 'Preparing test report'

            script {
                if (fileExists('playwright-report/index.html')) {

                    publishHTML(target: [
                        reportName: 'Playwright HTML Report',
                        reportDir: 'playwright-report',
                        reportFiles: 'index.html',
                        keepAll: true,
                        alwaysLinkToLastBuild: true,
                        allowMissing: true
                    ])

                    bat 'zip -r playwright-report.zip playwright-report'

                }
            }

            archiveArtifacts(
                artifacts: 'playwright-report/**,playwright-report.zip',
                allowEmptyArchive: true
            )

            emailext(
                to: 'rajeshwarimp1830@gmail.com',
                subject: "Playwright Test Result - ${currentBuild.currentResult}",
                mimeType: 'text/html',
                body: """
                    <h2>Playwright Automation Execution Report</h2>

                    <p>Build Number: ${BUILD_NUMBER}</p>

                    <p>Build Status: ${currentBuild.currentResult}</p>

                    <p>Project: ${JOB_NAME}</p>

                    <p>
                    <a href="${BUILD_URL}">Open Jenkins Build</a>
                    </p>

                    <p>
                    <a href="${BUILD_URL}artifact/playwright-report/index.html">
                    View Playwright HTML Report
                    </a>
                    </p>
                """,
                attachmentsPattern: 'playwright-report.zip'
            )
        }
    }
}
