#!/usr/bin/env node

// Automated test for wizard.js
// Simulates user input to test the wizard flow

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const wizardPath = path.join(__dirname, '..', 'wizard.js');

console.log('🧪 Testing OpenClaw Wizard...\n');

// Test scenarios
const scenarios = [
  {
    name: 'Telegram Setup',
    inputs: [
      '1\n',                                    // Choose Telegram
      '123456789:ABCdefGHIjklMNOpqrsTUVwxyz\n', // Valid token format
      'n\n'                                      // Don't start gateway
    ]
  },
  {
    name: 'Discord Setup',
    inputs: [
      '2\n',                                                              // Choose Discord
      'EXAMPLE_DISCORD_BOT_TOKEN_FOR_TESTING\n', // Example Discord token format
      'n\n'                                                               // Don't start gateway
    ]
  },
  {
    name: 'Invalid Token Retry',
    inputs: [
      '1\n',           // Choose Telegram
      'badtoken\n',    // Invalid token
      '12345:test\n',  // Still invalid
      '\x03'           // Ctrl+C to exit
    ]
  }
];

function runTest(scenario) {
  return new Promise((resolve, reject) => {
    console.log(`\n${'='.repeat(50)}`);
    console.log(`Testing: ${scenario.name}`);
    console.log('='.repeat(50));

    const wizard = spawn('node', [wizardPath], {
      stdio: ['pipe', 'pipe', 'pipe']
    });

    let output = '';
    let inputIndex = 0;

    wizard.stdout.on('data', (data) => {
      const text = data.toString();
      output += text;
      process.stdout.write(text);

      // Send next input after a short delay
      if (inputIndex < scenario.inputs.length) {
        setTimeout(() => {
          wizard.stdin.write(scenario.inputs[inputIndex]);
          inputIndex++;
        }, 100);
      }
    });

    wizard.stderr.on('data', (data) => {
      process.stderr.write(data);
    });

    wizard.on('close', (code) => {
      console.log(`\n✓ Test completed with exit code: ${code}\n`);
      resolve({ scenario: scenario.name, code, output });
    });

    wizard.on('error', (error) => {
      reject(error);
    });

    // Timeout after 10 seconds
    setTimeout(() => {
      wizard.kill('SIGINT');
      resolve({ scenario: scenario.name, code: -1, output, timeout: true });
    }, 10000);
  });
}

async function runAllTests() {
  const results = [];

  for (const scenario of scenarios) {
    try {
      const result = await runTest(scenario);
      results.push(result);
    } catch (error) {
      console.error(`❌ Test failed: ${error.message}`);
      results.push({ scenario: scenario.name, error: error.message });
    }
  }

  // Summary
  console.log('\n' + '='.repeat(50));
  console.log('TEST SUMMARY');
  console.log('='.repeat(50));

  results.forEach(result => {
    const status = result.error ? '❌' : result.timeout ? '⏱️' : '✅';
    console.log(`${status} ${result.scenario}`);
    if (result.error) console.log(`   Error: ${result.error}`);
    if (result.timeout) console.log(`   Timeout after 10s`);
  });

  // Save results
  const reportPath = path.join(__dirname, 'wizard-test-results.json');
  fs.writeFileSync(reportPath, JSON.stringify(results, null, 2));
  console.log(`\n📄 Full results saved to: ${reportPath}\n`);
}

runAllTests().catch(console.error);
