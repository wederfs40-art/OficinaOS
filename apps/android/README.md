# OficinaOS — App Android (`apps/android`)

Aplicativo mobile em **Expo (React Native + TypeScript)** para celulares e tablets Android da oficina.

## Como rodar em desenvolvimento
```bash
cd apps/android
npx expo start
```

## Como gerar o `.apk` na nuvem (sem precisar de Android Studio)
```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```
Ao finalizar, o EAS gera o link direto para download do `.apk`.
