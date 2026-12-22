import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const { data } = JSON.parse(readFileSync(
  new URL('../.evidence/acceptance/evidence-acceptance.json', import.meta.url), 'utf8',
));

function writes(id) {
  const flow = data.flows.find(flow => flow.id === id);
  assert.ok(flow, 'Missing flow ' + id);
  return Object.fromEntries(flow.steps
    .filter(step => step.route.method.toUpperCase() === 'POST')
    .map(step => {
      const example = data.examples[step.exampleRef];
      return [example.origin.stepRef, example.value];
    }));
}

test('the revised report retains the sealed sample and identifies the first report', () => {
  const initial = writes('standard-test-report');
  assert.equal(initial.report.report_digest, initial.received.original_report_digest);
  const retest = writes('disputed-retest-flow');
  for (const step of ['report', 'retest', 'revised'])
    assert.equal(retest[step].sample_id, retest.custody.sample_id);
  assert.equal(retest.revised.original_report_digest, retest.report.report_digest);
  assert.notEqual(retest.revised.report_digest, retest.report.report_digest);
});
