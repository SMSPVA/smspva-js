# Changelog

## 0.3.0

- Add the optional `exclusive` flag to `getdata`, `getdataWithProviders`, `getcount`, `getCountWithProviders` and `get_default_services`. Existing requests omit it by default.

## 0.2.0

- Add optional Rental `voice` and `voicecount` filters. Existing calls omit both by default.
- Preserve voice availability by country or operator and the nullable `orders` voice flag.

## 0.1.0

- Prepare the first release without a prerelease suffix.
- Add Rental extension-price quotes with `id` and `days`, plus optional operator tariff requests.
- Preserve operator pricing, mixed multi-service results and string/integer rental expiry values.
- Cover all 62 operations with wire-contract and local response tests; no paid API requests.

## 0.1.0-alpha.4

- Add number reuse, phone readiness, and SMS reception start for Activation V2.
- Preserve method-specific HTTP 202 responses, retryAfter and nullable order expiry.
- Cover all 61 operations while preserving the existing 58 contracts.

## 0.1.0-alpha.3

- Add all-country and country-specific compact Activation counts with optional provider ratings.
- Preserve raw counts, rating fields, country casing, documented authentication and all existing method names.
- Cover all 58 operations with local mock and wire-contract tests.

## 0.1.0-alpha.2

- Improve installation and quickstart instructions, API coverage and contextual links to the SMSPVA service, documentation and support.
- Update package descriptions and homepage metadata.


## 0.1.0-alpha.1

- Add asynchronous JavaScript and TypeScript clients for all 56 documented Activation V2, Rental and Private Email operations.
- Support ESM and CommonJS with TypeScript declarations.
- Preserve documented HTTP methods, parameters, response fields, pending SMS and no-stock results.
- Include cancellation, timeouts and an SMS polling helper with a saved expiry.
- Add MIT licensing and local contract tests. Alternative API is excluded.

This alpha has not been validated against paid production operations.
