# Russian localization (in progress)

Russian translations are incremental. English remains the fallback; Russian is the default language of the web interface before sign-in and after sign-out; saved user preferences still apply after sign-in. The backend and existing association defaults are unchanged. Russian can be selected in account and association settings. The backend also recognizes ru-RU.

Coverage: 4859 of 6478 source keys are present in the Russian dictionary (including intentionally unchanged names and identifiers), plus 116 additional Russian plural forms. Remaining: 1619 source keys. This iteration includes email templates, SMS, moving and transfer workflows, fees, charges, accounting, and data access reports. The board work-order panel and the contractor’s link page now have complete Russian dictionary coverage. This update adds 1273 source keys across issues, settings, registers, personal data protection, the feed, meetings, and the board mailbox. The new machine-assisted text requires further editorial review in the interface, especially for legal wording.

## Currency for OpenRyaBeevo

The deployment is intended for a Russian association and uses Russian rubles (RUB, ₽) for monetary amounts across all interface languages. There is no currency field or automatic conversion in the existing single-currency data model. Existing numerical amounts are unchanged; any previously recorded SEK amounts must be reviewed before upgrading. Use test data until the local accounting and payment rules are adapted. Swedish payment identifiers (Bankgiro, Plusgiro) and statutory rules remain part of the upstream model. The external accounting export is still based on the upstream contract and requires a separate adaptation to Russian accounting.

Before merging: complete translations, review i18next plural forms, verify placeholders and rich-text markers, review hardcoded language checks and locale-dependent formatting, run type checks and tests, verify a clean installation and existing user settings, and test Russian mail and public pages.
