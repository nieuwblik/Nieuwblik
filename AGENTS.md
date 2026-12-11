# Projectregels

- Houd actiegerichte metadata en zichtbare koppen voor handgeschreven stadspagina's bij in `cityLokaal`, zodat gegenereerde basisdata veilig opnieuw kan worden opgebouwd.
- Genereer `robots.txt` uitsluitend via de sitemapgenerator, omdat iedere build het publieke bestand opnieuw schrijft.

- Store each article's category in the blog data and define the shared category union in `src/data/blogCategories.ts`, so overview filters and article labels use the same source.
- Keep pending mailing schema types in a local client extension until its migration is applied, so generated database files remain untouched.- Load the ChatGPT ads pixel (oaiq) only after cookie consent and never on /admin, because it is an advertising tracker under EU consent rules.
