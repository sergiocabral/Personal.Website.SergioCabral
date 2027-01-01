# Como mudar este site

Instruções para a IA que altera o site de Sergio Cabral. O [README](./README.md) explica como a aplicação roda.

**O trabalho acontece na branch `next`.** A `main` guarda o site anterior, que continua publicado, e cada envio a ela vai ao ar. Não envie nada à `main` até a troca de hospedagem, quando ela avança para a `next`.

## Passo a passo

1. Trabalhe num clone, na branch `next`, na pasta que a máquina reserva para os projetos. Confira antes se ele já existe e nunca o apague para clonar de novo. Se estiver limpo, atualize com `git pull --ff-only`. Se tiver mudança sem commit ou commit sem envio, pode ser trabalho de outra sessão: pergunte.
2. Faça a mudança e teste com `PORT=4321 npm start`, em `http://localhost:4321`. Se a porta estiver em uso, escolha outra. Encerre o teste no fim.
3. Faça o commit assinado na `next`, com a mensagem em inglês no padrão Conventional Commits, e envie.
4. Publique com o comando de publicação da máquina, que está nas instruções gerais dela. O servidor busca a `next`, instala, compila e troca a versão. Se algo falhar, a anterior continua em execução, e o motivo aparece na tela. Sem esse comando, pergunte a quem cuida do site.
5. Confira pelo mesmo comando a versão que ficou em execução. Enquanto o site novo não tiver endereço, a mudança é conferida no teste local: a publicação só mostra que o servidor sobe com ela.
6. No fim, siga a regra da máquina sobre o clone. Se ela não disser nada, mantenha-o e pergunte à pessoa se quer apagá-lo. Só apague o que já foi enviado e publicado.

O site novo já roda num servidor próprio, ainda sem endereço público. O endereço entra aqui quando for escolhido.

## Cuidados

- **Não invente conteúdo.** Textos, fotos, preços e contatos vêm do dono do site. Depois da publicação, um texto de teste também aparece para os visitantes: combine quando ele sai.
- **Não instale pacotes npm fora do servidor.** Eles executam código ao instalar. Para mudar uma dependência, use `npm install <pacote> --package-lock-only --ignore-scripts`.
- **Não ponha segredos no Git.**
- **Login, pagamento ou dados de clientes** pedem outro tipo de hospedagem, com testes e revisão. Avise a pessoa antes de começar.
- O endereço, o DNS e o servidor ficam com quem cuida da hospedagem.
