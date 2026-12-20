# LabScout

[Open the directory](https://sazzad8311.github.io/labscout/)

LabScout lists PhD and research master’s opportunities in the United States, Canada and Australia. It runs as a static GitHub Pages directory under `labscout/`. Navigation, filters, sorting and application tracking run in the browser. The portfolio at the repository root has its own files.

## Updating the directory

A scheduled ChatGPT task performs public web searches around 7 a.m. America/Chicago and uses the GitHub connection to update only `labscout/opportunities.json` on `main`. The schedule is managed in ChatGPT. Copying the site to another account does not transfer that schedule. The board reads the data on page load. Changes take effect after GitHub Pages publishes the commit.

For each search, cover the three countries and both degree levels. Look for original LinkedIn announcements, university project pages and individual faculty or lab sites. Use the upcoming intake year and vary the discipline. Include fields outside computing and engineering. Search terms can include research assistantship, PhD scholarship, thesis MSc, MPhil, MASc, graduate openings and recruiting students. Where possible use multiple sources to check the university deadline. List an opening only when a primary source confirms the professor, funding and current recruitment. Use the professor directory for broader invitations and previous calls. Do not copy full announcements. Public sources may be incomplete and an opening may fill early.

Read the current JSON and its blob SHA using GitHub. Preserve existing IDs and dates added. Merge matching projects by university, supervisor, subject and intake, even if the LinkedIn post and faculty page have different URLs. Keep degree-specific eligibility separate. Retain expired calls. Set `closed: true` only when a position has been filled or withdrawn. Keep valid routes with later deadlines. Never redate an old announcement to keep it visible. Refresh the oldest sources in batches. Never change a checked date on a failed read or erase the catalog after a search error.

### Data conventions

The JSON object contains `lastSearch` and two arrays, `openings` and `professors`. Preserve both on every update. Each row in `openings` is a complete research call. One call can accept multiple degrees. A row count is not an estimate of funded seats. Follow the example rows and validation in [directory.js](directory.js).

- Use local ISO dates in YYYY-MM-DD format. `added` is the first directory appearance. `checked` records a successful source review. `lastSearch` records a completed search in US Central time. Do not present an unknown post date as a new post.
- The stable `id` uses lowercase letters, numbers and hyphens. Use the official source in `source` and optional secondary links in `extra` as label and url pairs. Use complete HTTPS URLs. Specify University, Lab, Faculty or LinkedIn in `sourceType`. Label any secondary LinkedIn link as such.
- `country` accepts USA, Canada or Australia. Use the university’s city and two-letter state or province where applicable. Set `timezone` to an IANA campus time zone when known. The site estimates local time by region if omitted.
- `fields` are filter groups. `tags` are two specific topics. Keep the title short. In `professor`, use the faculty member’s name. Use `lab` for a research group, department or topic.
- Reserve Fully funded for explicit statements or evidence of both tuition and stipend. If funding is conditional, specify the condition. Keep the original currency and period. Use an empty string for `amount` when no number is stated. State the source of support and any cost exclusions in `funding`.
- Set `researchAssistantship` to the boolean `true` only if the source offers a graduate research assistantship, including a stated RA/TA option. Explain any alternatives or conditions in `funding`. A stipend, generic assistantship or teaching-only role does not qualify. Leave the flag out if the funding mechanism is unclear.
- For each country, run a dedicated public LinkedIn post search for professor calls mentioning GRA, research assistantships or funded places. Open the original post and cross-check program dates. Retain the direct post URL in `source` or `extra` even when the same call has a lab page. The [LinkedIn and GRA filters](https://sazzad8311.github.io/labscout/?source=LinkedIn&funding=GRA) work together.
- Use International welcome, International only, Domestic only or Unspecified for `international`. Never infer eligibility from a missing restriction. Explain degree-specific preferences in `eligibility`.
- `dates` contains objects with `date`, `label` and `kind`. Use `due` for final application dates and `priority` for review dates or funding consideration. Multiple deadlines must say which route each covers. For undated calls use an empty array. Set `untilFilled` only when explicit. The optional `expires` field can end display after a known intake cutoff. An opening leaves the live results after the last firm date, when its display cutoff passes, or after 45 days without a source check.

### Finding professors

Start from department directories in each country. Follow faculty links to personal websites, lab pages and prospective student instructions. Check public LinkedIn posts by the same faculty. Rotate disciplines and institutions across searches. Confirm the author, university and current contact route. An invitation without a semester belongs in [Professors](https://sazzad8311.github.io/labscout/?page=professors) even when funding and the next intake are unknown.

Each `professors` row needs a unique `id` beginning with `faculty-`, plus `professor`, `university`, `city`, `country`, `lab`, `fields`, `tags`, `degrees`, `description`, `method`, `contact`, `source`, `sourceType`, `extra`, `added` and `checked`. Use the faculty or lab instructions as the main source where possible. Include the department or LinkedIn post in `extra`. Use `past` to summarize prior calls and `fundingNote` for current caveats. Keep old award amounts and deadlines out of the professor record.

- Use `Email welcome` only for an explicit invitation. Include the public academic `email` and what to send in `contact`. Respect eligibility, timing and subject line instructions.
- Use `Program first` when the professor directs students to a formal application or form. Respect requests to avoid unsolicited email.
- Use `Check first` for uncertain capacity or timing. A profile moves to this label after 90 days without review and its email is hidden until a fresh check.
- Use `Past recruitment` with a `past` note and no email if only a previous call is confirmed. An old deadline alone does not imply available funding or an invitation to email.

The page builds a profile automatically from each expired or closed listing. Prior calls are grouped by institution and professor. Use consistent names across both arrays. If an independent source confirms a standing invitation, add or update that person in `professors`. Current openings appear as separate links on the profile. A priority date alone does not end a call. A stale record alone does not prove it has closed. Review at least five older open listings and three older profiles daily, plus approaching deadlines.

Run `node check.cjs` here with Node.js 18 or newer. Read the latest file before applying a change, validate the merged JSON, then update it with the exact current SHA. On a write conflict, read again and reapply just the changes. Confirm the new file and Pages build. Keep the last good revision if validation fails. Commit history provides a record of updates.

## Development and privacy

No build or package installation is required. Serve this folder through a local HTTP server to test the JSON requests. Check syntax with `node --check app.js` and `node --check directory.js`. Relative paths support a subdirectory. Saved listings and statuses use the visitor’s browser storage. CSV and iCalendar files are created locally and do not synchronize after download. The site does not send applications, collect resumes or require an account.

Inter and Fraunces are bundled with their licenses in [fonts](fonts/). The campus drawing is an illustration. Lettermarks help readers distinguish schools. LabScout is independent of the universities.
