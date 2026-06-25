# frameworks-front-end-t9

Repositório da disciplina Frameworks Front-end (Turma 9)

## Atualizando o repositório local

O código produzido em sala de aula, e compartilhado neste repositório, pode ser atualizado no repositório local com o comando:

```console
git pull
```

No entanto, se foram feitas alterações no repositório local, o comando acima pode gerar conflitos. Para evitar lidar com isso, é possível forçar uma atualização com o repositório remoto por meio dos comandos:

```console
git fetch origin
git reset --hard origin/main
```

O primeiro comando recebe as atualizações mais recentes do repositório remoto, e o segundo descarta todas as alterações locais e atualiza com o histórico mais recente do repositório remoto (branch main).

## Dependências do projeto

As dependências do projeto não são compartilhadas no repositório. Para instalar as dependências, a partir da raiz do projeto, no prompt de comandos, digite: `npm install`.

## Ambiente de Desenvolvimento

> [!WARNING]
> A preparação adequada do ambiente de desenvolvimento é fundamental para o bom andamento das atividades da disciplina. Dedique atenção a esse passo e certifique-se de que o ambiente está corretamente configurado.

- [Preparação do Ambiente de Desenvolvimento Back-end](https://github.com/webacademyufac/tutoriais/blob/main/ambiente-desenvolvimento-backend.md)
- [Preparação do Ambiente de Desenvolvimento Front-end](https://github.com/webacademyufac/tutoriais/blob/main/ambiente-desenvolvimento-frontend.md)

## Material de Apoio

### Sites de referência

- Angular Docs: <https://v21.angular.dev/overview>
- TypeScript Documentation: <https://www.typescriptlang.org/docs/>
- MDN Web Docs - Aprendendo desenvolvimento web: <https://developer.mozilla.org/pt-BR/docs/Learn>
- Using Angular in Visual Studio Code: <https://code.visualstudio.com/docs/nodejs/angular-tutorial>
- Engenharia de Software Moderna: <https://engsoftmoderna.info/>

### SGCM - Sistema de Gerenciamento de Clínica Médica

A demonstração de uso das ferramentas e tecnologias abordadas na capacitação é baseada em um projeto de exemplo, o SGCM. A documentação do projeto está disponível [em outro repositório](https://github.com/webacademyufac/sgcmdocs):

- [Principais funcionalidades](https://github.com/webacademyufac/sgcmdocs#principais-funcionalides)
- [Histórias de usuário](https://github.com/webacademyufac/sgcmdocs#histórias-de-usuário)
- [Fluxo de Atendimento](https://github.com/webacademyufac/sgcmdocs#fluxo-de-atendimento)
- [Diagrama de Classes](https://github.com/webacademyufac/sgcmdocs#diagrama-de-classes)
- [Diagrama Entidade Relacionamento](https://github.com/webacademyufac/sgcmdocs#diagrama-entidade-relacionamento)

### Conteúdo da Disciplina

- [Texto de Referência](./docs) — Fundamentos teóricos: Frameworks JavaScript, TypeScript, Angular, componentes, roteamento, templates e comunicação com APIs REST.
- [Tutorial](./docs/TUTORIAL.md) — Construção do front-end para funcionalidade de atendimento do SGCM.

> [!NOTE]
> Encontrou algum erro ou tem uma sugestão de melhoria no texto de referência ou no tutorial? Abra uma [issue](../../issues) ou envie um [pull request](../../pulls).
