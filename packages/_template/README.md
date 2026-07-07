# Shared Package Template

## Create a new package

```bash
cp -r _template validation
```

Rename:

- package.template.json → package.json
- tsconfig.template.json → tsconfig.json
- tsup.config.template.ts → tsup.config.ts
- index.template.ts → index.ts

Change the package name:

```json
"name": "@shopsphere/validation"
```

Run from the project root:

```bash
pnpm install
```