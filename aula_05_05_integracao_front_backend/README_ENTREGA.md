# Entrega da Aula 05/05/2026

## O que foi implementado

Foi realizada a integração entre o frontend em React Native/Expo e o backend em Spring Boot.

No frontend:
- Instalação/configuração do Axios.
- Criação da camada `src/services`.
- Criação do arquivo central `api.ts`.
- Criação dos serviços:
  - `medicoService.ts`
  - `pacienteService.ts`
  - `especialidadeService.ts`
- Atualização do `App.tsx` para consumir dados reais da API.
- Adição de loading, tratamento de erro e renderização das listas de médicos e pacientes.

No backend:
- Habilitação de CORS nos controllers com `@CrossOrigin`.
- Conferência dos endpoints:
  - `GET /medicos`
  - `GET /pacientes`
  - `GET /especialidades`

## Como testar

### Backend

Rodar o projeto Spring Boot e acessar:

```txt
http://localhost:8080/medicos
http://localhost:8080/pacientes
http://localhost:8080/especialidades
```

Os três endpoints devem retornar JSON.

### Frontend

Dentro da pasta do projeto React Native:

```bash
npm install
npx expo install axios
npm start
```

Abrir com a opção Web ou Expo Go.

## Atenção ao BASE_URL

No arquivo:

```txt
src/services/api.ts
```

A URL padrão está assim:

```ts
const BASE_URL = "http://localhost:8080";
```

Trocar se necessário:

```ts
// Android Emulator
const BASE_URL = "http://10.0.2.2:8080";

// Celular físico
const BASE_URL = "http://SEU_IP_LOCAL:8080";
```

## Commit sugerido

```bash
git add .
git commit -m "Integra frontend React Native com backend Spring Boot"
git push
```

## Como pegar o ID do último commit

```bash
git log -1 --oneline
```

Ou somente o hash:

```bash
git rev-parse HEAD
```

## Texto para enviar na entrega

Implementação realizada conforme solicitado na aula. O frontend React Native agora consome dados reais do backend Spring Boot utilizando Axios. Foram criados os serviços para médicos, pacientes e especialidades, além da configuração central da API. Também foram tratados os estados de carregamento e erro na interface.

Link do repositório: COLE_AQUI_O_LINK_DO_REPOSITÓRIO

ID do último commit: COLE_AQUI_O_HASH_DO_COMMIT
