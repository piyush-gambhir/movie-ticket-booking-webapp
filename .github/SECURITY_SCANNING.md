# Dependency security

GHSA-gcqx-w48m-w2h4 affects deepmerge 4.2.0 through 4.3.1. The app previously included it
through html-to-text 9 in both email-renderer routes and kept it on a locally patched 4.3.1.

@react-email/render 2.3 depends on html-to-text 10, which replaced deepmerge with
deepmerge-ts. deepmerge is no longer installed, so the local pnpm patch, version selector and
audit exception were removed together.

The required Security checks gate depends on a job that installs the frozen lockfile, verifies
that html-to-text 10 or newer is resolved through both email-renderer routes without deepmerge,
runs the prototype-key regression against the merge library actually used, and runs the full
audit. The regression exercises null-prototype defaults, a null nested default, a target with an
own prototype key, and an array element, plus normal merges and email text rendering. Every
reported audit advisory fails CI.
