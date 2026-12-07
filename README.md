# SCORM 1.2 feasibility proof — Make Feedback Useful

7 December 2026. **Experimental; not release-certified. Do not merge this isolated package branch into the public site.**

Baseline public commit: 96d644025f377e8975458376f3d3a75524e91ad3; source blob ac39fc7419512add1860537461f5aaf31fe91430; reference blob 399e77ec393be11c65c676344be9c1b097a53a82.

One SCO; manifest and four packaged files at ZIP root. Original journey identifiers, participant note identifiers and reference content preserved. Added LMS-specific administrative completion action and local storage namespace. Current public delivery unchanged.

## Executed tests
21/21 mock runtime checks passed; see adapter-test-results.json and reproducible test-adapter.js.

## Packaging checks
- imsmanifest.xml: 801 bytes; CRC32 5b6bc7ef
- index.html: 338508 bytes; CRC32 485c1dcc
- scorm-adapter.js: 5108 bytes; CRC32 d0ff9baa
- Make_Feedback_Useful_AI_Facilitator_Reference_v1.0_Trial.txt: 87673 bytes; CRC32 bd8e5b21

All inline scripts parsed. ZIP local entries/CRC/content and central directory checked. Manifest resource paths correspond to packaged files. No third-party LMS import, formal XML schema validation, full browser DOM test, mobile iframe or actual persistence across LMS browsers performed. Mock runtime tests are not formal SCORM conformance certification. A customer pilot must test actual hosting, API visibility, user isolation across shared browsers and organisations, storage policies, resume and package updates, reset/retake semantics, completion, resource downloads, AI policies and accessibility. Local notes do not sync across devices; no private notes sent to LMS. If storage unavailable or no learner ID, session-only storage with backup warning. Learner key isolation is not security on an untrusted/shared device; export and clear private notes where appropriate. Separate admin completion from competence. No central participant storage or reporting of private reflections. SCORM 2004/xAPI/cmi5/LTI and SSO deferred.

## How to run
Download the ZIP from this branch. Import into a SCORM 1.2 test LMS as one course; do not upload to production. Launch with a test registration, enter synthetic notes, navigate, leave and relaunch, confirm bookmark and local notes, check logs contain only administrative fields, complete explicitly after the final review. Run independent platform/device tests before claiming compatibility. Run node test-adapter.js against scorm-adapter.js to reproduce mock checks.
