# Profile & journey

Open the signed-in studio and choose **Profile & journey**.

- **Education & introduction:** choose Student, Graduate or Professional; set study year, college, degree, location and introduction text. The role/year prefix is generated once and shared by Home, About, Contact, mobile navigation and metadata. Graduation is a deliberate edit, never inferred from a date. Update the free-text education description when graduating too.
- **Experience:** education appears first automatically. Add, reorder or remove up to 20 roles. The last two entries in your chosen order appear as homepage facts. For an ongoing role, enter its start month and tick “I currently work here”. Calendar months are counted inclusively: January through August is 8 months. The count refreshes on page requests using India time. When you leave, untick it and supply an end month. If completed dates are unknown, use a fixed duration instead. The verified eight-month placement is preserved. The current placement has no invented start date and displays “Ongoing” until you enter it.
- **Email & links:** change the public contact email, booklet URL and up to eight labelled social/app links. Use https:// links. Blank URLs are hidden. Changing the public email does not change the private sign-in account. No phone field is exposed.

Use **Review shared text**, then **Publish profile**. Edits are held in the current tab until published; they are not saved drafts. Leaving warns about unsaved changes. A second tab cannot overwrite a newer published revision without reloading. Existing projects, images and video are unaffected.

Database setup: `docs/studio-profile.sql` has already been applied to the existing Supabase project. No new environment variables are required. New installations must apply it before running this code. The table stores only published public biography data; RLS permits updates solely for studio editors, with no anonymous writes. Sign-in, membership checks, same-origin checks and body limits protect the API.

Validation: production build, regression tests, date/URL/graduation tests, shared route rendering, and rollback-only database permission/concurrency assertions. Existing analytics ingestion and password-protection advisor notices are unrelated to this table; no new profile security notices were reported.
