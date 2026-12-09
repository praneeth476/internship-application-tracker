import { test } from 'node:test';
import assert from 'node:assert/strict';
import Application from './Application.js';

test('should reject an application without required fields', async () => {
  const application = new Application({});

  await assert.rejects(
    application.validate(),
    (error) => {
      assert.ok(error.errors.companyName);
      assert.ok(error.errors.jobRole);
      assert.ok(error.errors.applicationDate);
      return true;
    }
  );
});

test('should reject an invalid application status', async () => {
  const application = new Application({
    companyName: 'Google',
    jobRole: 'Developer Intern',
    applicationDate: '2026-12-09',
    status: 'Pending'
  });

  await assert.rejects(
    application.validate(),
    (error) => {
      assert.ok(error.errors.status);
      return true;
    }
  );
});

test('should accept a valid application', async () => {
  const application = new Application({
    companyName: 'Google',
    jobRole: 'Developer Intern',
    applicationDate: '2026-12-09',
    status: 'Applied'
  });

  await application.validate();
});