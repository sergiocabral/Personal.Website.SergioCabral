# Sergio Cabral

Site em Node.js. O `npm start` sobe a aplicação na porta de `PORT`, que é a 3000 se nada for definido, em todas as interfaces e não só em `localhost`.

**Esta é a branch `next`, com o site novo.** A `main` guarda o site anterior, que continua publicado.

- A publicação roda `npm ci`, depois `npm run build`, se existir, e por fim o script `start`. Por isso, o `package-lock.json` acompanha toda mudança de dependência.
- No servidor, o script `start` roda com `node --run start`, sem o npm: os scripts `prestart` e `poststart` não rodam.
- O `npm start` serve a versão pronta, e não o modo de desenvolvimento.
- Os dados ficam na pasta de `STATE_DIRECTORY`, fora do código. Os segredos chegam por variáveis de ambiente. Nenhum dos dois entra no Git.
- Todo commit é assinado.
