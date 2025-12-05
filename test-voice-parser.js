// Test script for voice parser
import { parseVoiceInput } from '../src/utils/voiceParser.js';

console.log('🧪 Testing Voice Parser\n');
console.log('='.repeat(80));

const testCases = [
    {
        name: 'Example from requirements',
        input: 'Create a high priority task to review the pull request for the authentication module by tomorrow evening',
    },
    {
        name: 'Urgent task with specific time',
        input: 'urgent task to fix the production bug by today at 5pm',
    },
    {
        name: 'Low priority task with relative date',
        input: 'low priority task to update documentation in 3 days',
    },
    {
        name: 'Critical task with day name',
        input: 'critical task to deploy the new feature next Monday morning',
    },
    {
        name: 'Task with absolute date',
        input: 'important task to prepare presentation for December 10th afternoon',
    },
    {
        name: 'Simple task without date',
        input: 'create task to review code',
    },
];

testCases.forEach((testCase, index) => {
    console.log(`\n${index + 1}. ${testCase.name}`);
    console.log(`Input: "${testCase.input}"`);
    console.log('Parsed Output:');
    const result = parseVoiceInput(testCase.input);
    console.log(JSON.stringify(result, null, 2));
    console.log('-'.repeat(80));
});

console.log('\n✅ Voice parser testing complete!\n');
