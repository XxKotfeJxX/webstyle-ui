# Security Policy

## Supported versions

Until the first stable release, only the latest commit on `main` receives security fixes. A formal
support matrix will be published with version 1.0.

## Reporting a vulnerability

Use GitHub private vulnerability reporting for this repository. Do not disclose exploitable details
in a public issue. Include affected versions, impact, reproduction steps, and a suggested mitigation
when possible. Maintainers aim to acknowledge reports within seven days.

## Registry trust model

Registry metadata and files are untrusted. The CLI validates schemas, rejects absolute paths and
directory traversal, restricts writes to the configured destination, and does not execute registry
scripts. Users must explicitly choose third-party registry URLs and review copied code before use.
