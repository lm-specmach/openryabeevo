# Russian localization (in progress)

Russian translations are incremental. English remains the fallback; Russian is the default language of the web interface before sign-in and after sign-out; saved user preferences still apply after sign-in. The backend and existing association defaults are unchanged. Russian can be selected in account and association settings. The backend also recognizes ru-RU.

Coverage: 4859 of 6478 source keys are present in the Russian dictionary (including intentionally unchanged names and identifiers), plus 96 additional Russian plural forms. Remaining: 1619 source keys. This iteration includes email templates, SMS, moving and transfer workflows, fees, charges, accounting, and data access reports. The board work-order panel and the contractor’s link page now have complete Russian dictionary coverage. The resident issue form, issue lists, and filing from posts now have complete Russian dictionary coverage. The board’s issue handling and linking flows are now covered, including duplicate handling and shared-fault notices.

## Currency for OpenRyaBeevo

The deployment is intended for a Russian association and uses Russian rubles (RUB, ₽) for monetary amounts across all interface languages. There is no currency field or automatic conversion in the existing single-currency data model. Existing numerical amounts are unchanged; any previously recorded SEK amounts must be reviewed before upgrading. Use test data until the local accounting and payment rules are adapted. Swedish payment identifiers (Bankgiro, Plusgiro) and statutory rules remain part of the upstream model. The external accounting export is still based on the upstream contract and requires a separate adaptation to Russian accounting.

The 75% milestone adds 1201 manually translated source keys, including audit entries, access reports, the board mailbox, displays, the feed, site editing, and event messages. Locale keys, placeholders, rich-text tags, and previous entries were checked before the build.

Before merging: complete translations, review i18next plural forms, verify placeholders and rich-text markers, review hardcoded language checks and locale-dependent formatting, run type checks and tests, verify a clean installation and existing user settings, and test Russian mail and public pages.
