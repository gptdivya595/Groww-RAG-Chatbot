# Documents Required For Production RAG

This project can be demoed with the seeded source pack, but the production version should ingest a clean official corpus.

## Minimum document set

Collect 15 to 25 official public URLs, grouped like this:

### Scheme-level documents

For each scheme in scope, collect:

1. Official scheme landing page
2. Official KIM page or KIM PDF
3. Official SID page or SID PDF
4. Latest factsheet or fund facts PDF

For 3 schemes, that usually gives you 12 documents.

### AMC service and help documents

Collect:

1. Official statement request page
2. Official consolidated account statement FAQ page
3. Official investor services hub
4. Official forms/downloads page
5. Official capital gains statement help page, if available

### Regulatory and industry documents

Collect:

1. SEBI Riskometer explainer
2. SEBI investor education page on mutual funds
3. AMFI factsheet directory or official AMC factsheet listing page
4. AMFI investor information page if needed for educational refusals

## Recommended first corpus for this repo

The current starter is seeded around HDFC Mutual Fund.

### Scheme pages

- HDFC Large Cap Fund direct scheme page
- HDFC Flexi Cap Fund direct scheme page
- HDFC ELSS Tax Saver direct scheme page

### Scheme documents

- HDFC Large Cap Fund KIM
- HDFC Large Cap Fund SID
- HDFC Large Cap Fund fund facts PDF
- HDFC Flexi Cap Fund KIM
- HDFC Flexi Cap Fund SID
- HDFC Flexi Cap Fund fund facts PDF
- HDFC ELSS Tax Saver KIM
- HDFC ELSS Tax Saver SID
- HDFC ELSS Tax Saver fund facts PDF

### Service/help pages

- HDFC request statement page
- HDFC consolidated account statement FAQ
- HDFC investor services hub
- HDFC forms/downloads page
- HDFC capital gains statement explainer

### Regulatory pages

- SEBI Riskometer page
- SEBI mutual fund education page
- AMFI factsheet page

## What fields to extract from each scheme document

For each scheme, structure these fields:

- `scheme_name`
- `scheme_category`
- `expense_ratio`
- `expense_ratio_plan_type`
- `exit_load`
- `minimum_sip`
- `minimum_lumpsum`
- `lock_in`
- `riskometer`
- `benchmark`
- `source_url`
- `document_type`
- `effective_date`
- `last_checked_at`

## What service/help intents to cover

- account statement download
- consolidated account statement
- capital gains statement
- dividend statement
- where to find forms
- what CAS means

## What not to ingest

- third-party blogs
- comparison/review sites
- social posts
- YouTube summaries
- broker marketing pages
- anything requiring login

