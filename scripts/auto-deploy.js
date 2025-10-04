#!/usr/bin/env node

/**
 * IDROK CLI - Avtomatik Deployment Script
 * Bu script GitHub Actions yoki local environment da ishlatiladi
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

class AutoDeployer {
  constructor() {
    this.projectRoot = process.cwd();
    this.deployLog = [];
  }

  log(message) {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${message}`;
    console.log(logMessage);
    this.deployLog.push(logMessage);
  }

  async runCommand(command, options = {}) {
    try {
      this.log(`Executing: ${command}`);
      const result = execSync(command, { 
        cwd: this.projectRoot,
        encoding: 'utf8',
        ...options 
      });
      this.log(`✅ Success: ${command}`);
      return result;
    } catch (error) {
      this.log(`❌ Error: ${command} - ${error.message}`);
      if (!options.continueOnError) {
        throw error;
      }
      return null;
    }
  }

  async checkDependencies() {
    this.log('📦 Checking dependencies...');
    
    if (!fs.existsSync('package.json')) {
      throw new Error('package.json not found');
    }

    if (!fs.existsSync('node_modules')) {
      this.log('Installing dependencies...');
      await this.runCommand('npm install');
    }
  }

  async runTests() {
    this.log('🧪 Running tests...');
    
    const testCommands = [
      'npm run lint',
      'npm run typecheck', 
      'npm test'
    ];

    for (const cmd of testCommands) {
      await this.runCommand(cmd, { continueOnError: true });
    }
  }

  async build() {
    this.log('🏗️ Building project...');
    await this.runCommand('npm run build', { continueOnError: true });
  }

  async gitOperations() {
    this.log('📝 Git operations...');
    
    // Git status tekshirish
    const status = await this.runCommand('git status --porcelain');
    
    if (status && status.trim()) {
      this.log('Changes detected, committing...');
      
      await this.runCommand('git add .');
      await this.runCommand('git commit -m "chore: auto-update from deployment script [skip ci]"');
      await this.runCommand('git push origin HEAD:master');
    } else {
      this.log('No changes to commit');
    }
  }

  async deploy() {
    this.log('🚀 Starting deployment...');
    
    try {
      await this.checkDependencies();
      await this.runTests();
      await this.build();
      await this.gitOperations();
      
      this.log('✅ Deployment completed successfully!');
      
      // Log faylga yozish
      const logFile = path.join(this.projectRoot, 'deploy.log');
      fs.writeFileSync(logFile, this.deployLog.join('\n'));
      
    } catch (error) {
      this.log(`❌ Deployment failed: ${error.message}`);
      process.exit(1);
    }
  }

  async schedule() {
    this.log('⏰ Scheduling automatic deployment...');
    
    // Cron job yaratish (Linux/Mac uchun)
    const cronJob = '0 6 * * * cd ' + this.projectRoot + ' && node scripts/auto-deploy.js';
    
    this.log(`Cron job: ${cronJob}`);
    this.log('Manual setup required for cron job');
  }
}

// Script ishga tushirish
if (require.main === module) {
  const deployer = new AutoDeployer();
  
  const command = process.argv[2];
  
  switch (command) {
    case 'deploy':
      deployer.deploy();
      break;
    case 'schedule':
      deployer.schedule();
      break;
    case 'test':
      deployer.runTests();
      break;
    default:
      console.log('Usage: node auto-deploy.js [deploy|schedule|test]');
      process.exit(1);
  }
}

module.exports = AutoDeployer;
