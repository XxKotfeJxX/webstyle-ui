# Registry

Registry schema v1 records metadata, dependencies, required package ranges, files, category,
frameworks, preview, documentation, and motion requirements. Official, community, private, and local
sources share this contract; no URL is hard-coded into the parser.

Registry input is untrusted. The loader rejects unknown schemas and unsafe paths. The CLI resolves
every copy target beneath the selected project root and never executes downloaded behavior.
