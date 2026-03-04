
npm i -D typescript @types/node
npx tsc --init 
npm install -D ts-node nodemon
npm install -D rimraf
npm install express
npm install @types/express
npm i dotenv env-var
npm install mongoose

1. **nodemon.json**
```
{
  "watch": ["src"],
  "ext": ".ts,.js",
  "ignore": [],
  "exec": "npx ts-node ./src/app.ts"
}
```

2. **package.json**
```
  "dev": "nodemon",
  "build": "rimraf ./dist && tsc",
  "start": "npm run build && node dist/app.js"
```

