# Russian localization

English remains the fallback; Russian is the default language of the web interface before sign-in and after sign-out; saved user preferences still apply after sign-in. The backend and existing association defaults are unchanged. Russian can be selected in account and association settings. The backend also recognizes ru-RU.

Coverage: all 6478 source keys are present in the Russian dictionary, including unchanged technical identifiers and formatting-only entries. The Russian dictionary also contains 150 additional plural forms. The remaining 1619 source keys were completed manually.

## Currency for OpenRyaBeevo

The deployment is intended for a Russian association and uses Russian rubles (RUB, ₽) for monetary amounts across all interface languages. There is no currency field or automatic conversion in the existing single-currency data model. Existing numerical amounts are unchanged; any previously recorded SEK amounts must be reviewed before upgrading. Use test data until the local accounting and payment rules are adapted. Swedish payment identifiers (Bankgiro, Plusgiro) and statutory rules remain part of the upstream model. The external accounting export is still based on the upstream contract and requires a separate adaptation to Russian accounting.

The 75% milestone adds 1201 manually translated source keys, including audit entries, access reports, the board mailbox, displays, the feed, site editing, and event messages. Locale keys, placeholders, rich-text tags, and previous entries were checked before the build.

Before merging: review hardcoded language checks and locale-dependent formatting, run type checks and tests, verify a clean installation and existing user settings, and test Russian mail and public pages.
