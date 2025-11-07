# curriculum-RN

Este é o repositório do app mobile construído com Expo e TypeScript. O projeto usa o roteador baseado em arquivos do Expo (`expo-router`) e contém componentes, hooks e exemplos de layout prontos para desenvolvimento.

## Tecnologias principais

- Expo (SDK) + Expo Router
- React Native
- React 19
- TypeScript
- ESlint (configuração via `eslint-config-expo`)

## Estrutura resumida do projeto

- `app/` - código da aplicação (file-based routing). Arquivos como `_layout.tsx`, `modal.tsx` e as telas estão aqui.
- `components/` - componentes reutilizáveis (UI, ícones, utilitários visuais).
- `assets/` - imagens e recursos estáticos.
- `hooks/` - hooks personalizados usados pela app.
- `constants/` - constantes de tema e configurações.
- `scripts/` - scripts utilitários do projeto (ex: `reset-project.js`).

Edite principalmente arquivos dentro de `app/` para trabalhar nas telas e navegação.

## Scripts úteis

Os scripts disponíveis no `package.json` deste pacote são:

- `npm install` - instala dependências
- `npm run start` - inicia o Metro/Expo DevTools (`expo start`)
- `npm run android` - inicia o projeto e tenta abrir no Android
- `npm run ios` - inicia o projeto e tenta abrir no iOS
- `npm run web` - inicia a versão web (Expo for Web)
- `npm run lint` - executa o linter (expo lint)
- `npm run reset-project` - script customizado que reseta a pasta `app` (ver `scripts/reset-project.js`)

## Como rodar localmente

Pré-requisitos:

- Node.js (recomenda-se uma versão LTS atual)
- npm ou Yarn
- (Opcional) Emuladores/simulators configurados para Android / iOS

Com o PowerShell (Windows) ou outro terminal, execute:

```powershell
# instalar dependências
npm install

# abrir o painel do Expo (web, emuladores, dispositivo físico)
npx expo start

# atalhos úteis
npm run android   # abre no Android
npm run ios       # abre no iOS
npm run web       # abre no navegador
npm run lint      # executa o lint
npm run reset-project # reseta o diretório app (veja scripts/reset-project.js)
```

Dica: escaneie o QR code do Expo DevTools com um dispositivo físico para abrir no Expo Go (se aplicável) ou use development builds conforme necessário.

## Contribuindo

- Faça um fork e crie uma branch com o seu feature/fix.
- Abra um pull request descrevendo a mudança.
- Verifique se o linter (`npm run lint`) passa.

## Observações

- O projeto está configurado para TypeScript. Tipos principais estão nas dependências dev.
- A maior parte da navegação e estrutura usa o `expo-router` (veja `app/_layout.tsx`).

## Status

Repositório privado. Ajuste a licença/contribuição conforme necessário.
