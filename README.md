# Cypress 16.4.0: service-worker issue reproduction

## Summary

In the published Cypress 16.4.0 binary, a service worker fails to register in Chrome when `forceHttp1: true` is set. The same test passes with Cypress 16.3.0. Cypress reports `ServiceWorker script evaluation failed`, although the worker itself is valid.

## Reproduction

Requires Node.js 22 or later and Chrome.

```sh
npm install
npm run test
```

The test visits a static page served by Cypress and registers `sw.js`. With Cypress 16.4.0, registration fails:

```text
TypeError: Failed to register a ServiceWorker ... ServiceWorker script evaluation failed
```

If you downgrade to Cypress 16.3.0, the test passes. Alternatively, it also passes if `forceHttp1` is set to `true`