# Steps to reproduce

- npm i
- No ts errors in index.ts
- Bump react-native-permissions to 5.5.1
- npm i
- `'"react-native-permissions"' has no exported member named 'PermissionStatus'. Did you mean 'PERMISSIONS'?` in index.ts as well as all other types from react-native-permissions resolves to `any`
- Update tsconfig.json to use `moduleResolution: "bundler"` and `module: "es2022"`
- Everything is resolved again, no errors in index.ts
