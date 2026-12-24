# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Público principal:** casais que moram juntos e dividem as contas da casa todo mês, muitas vezes em proporção diferente de 50/50. Quando dois públicos pedirem coisas diferentes, este tem prioridade.

**Públicos secundários:**

- Colegas de moradia, que usam o mesmo modelo de Lar.
- Amigos em eventos pontuais (viagem, churrasco, presente coletivo, vaquinha), inclusive participantes sem cadastro.

## Product Purpose

O Cowcular registra despesas pessoais e compartilhadas, calcula quanto cada pessoa deve e acompanha o repasse até a confirmação de quem recebeu.

## Positioning

O diferencial é a combinação de quatro coisas no mesmo app:

- **Lar e eventos juntos:** a casa, com ciclo mensal, e grupos temporários, somados à visão pessoal.
- **Ciclo mensal do Lar:** contas recorrentes, parcelas, adiamento e fechamento do mês com histórico.
- **Repasse confirmado:** quem paga marca, quem recebe confirma, e os dois veem a origem do valor.
- **Divisão proporcional:** percentual padrão por pessoa, que pode mudar em cada conta.

## Operating Context

- **Estágio:** uso próprio, pela autora e pessoas próximas. Os dados são reais e precisam ser preservados.
- **Dispositivos:** celular e computador têm o mesmo peso. Nenhum dos dois é versão reduzida do outro.
- **Rotina do Lar:** lançar contas ao longo do mês, preencher o valor das variáveis (água, luz) quando a fatura chega, acertar os repasses e fechar o mês.
- **Rotina do Grupo Avulso:** criar o grupo, convidar por link ou código, lançar gastos e encerrar com um resumo de saldos.

## Capabilities and Constraints

### Terminologia

| Termo | Significado |
| --- | --- |
| Lar | Grupo permanente, com ciclo mensal |
| Grupo Avulso | Grupo temporário, sem ciclo mensal |
| Conta | Despesa ou receita registrada |
| Divisão | Quanto cada participante paga em uma conta |
| Repasse | Valor que uma pessoa deve transferir a outra |
| Participante externo | Pessoa sem cadastro, apenas em Grupo Avulso |
| Balanço | Prévia de saldos do período, com quitação |
| Histórico | Fechamentos mensais registrados, apenas no Lar |

### Regras que a interface precisa respeitar

- A divisão de uma conta soma sempre 100% e prevalece sobre a divisão padrão do grupo.
- Repasse entre usuários cadastrados só é quitado com a confirmação de quem recebe. Com participante externo, o registro é unilateral.
- Contas podem ter valor zero; enquanto o valor for zero, não geram repasse.
- Contas recorrentes e parceladas existem no Lar e no uso pessoal, não no Grupo Avulso.
- O criador do grupo não pode ser removido nem perder o acesso de admin.
- O fechamento do mês pode ser manual ou automático, conforme a configuração do Lar. No automático, o mês só fecha depois de terminar e quando não resta conta em aberto.

### Limites

- O app registra repasses, mas não movimenta dinheiro nem se conecta a bancos.
- Fora do escopo da v1: app nativo, conversão de moedas, login social, exportação em PDF ou CSV e notificações por e-mail ou push.

### Em aberto

- Regras do adiantamento de parcelas (M-04 em `docs/specs/melhorias.md`).

## Brand Commitments

- **Nome:** Cowcular, trocadilho com _cow_, _calcular_ e _lar_. Também funciona como verbo: "vamos cowcular isso".
- **Logo:** o sino da vaca com o sinal de dividir, em `public/logo.svg`. Versões e regras em `docs/brand/logo/`.
- **Mascote:** a vaca, em `public/cow.png`. Aparece na tela vazia e no convite, não como logo.
- **Idioma:** português do Brasil.
- **Voz:** informal e bem-humorada em momentos leves, como boas-vindas e telas vazias. Direta e neutra em valores, dívidas, cobranças e erros.

## Evidence on Hand

- Especificações em `docs/specs/spec-v1.md` e `docs/specs/melhorias.md`.
- Não há depoimentos, números de uso, imprensa nem estudos de caso. Não inventar nenhum deles.

## Product Principles

1. **A casa vem primeiro.** Em caso de conflito, vale o que serve ao casal que fecha as contas todo mês.
2. **Todo valor tem origem.** Quem deve ou recebe consegue ver de qual conta o valor veio.
3. **Os dois lados confirmam.** O app não trata como quitado o que só uma pessoa afirmou, salvo com participante externo.
4. **Proporcional é normal.** Dividir diferente de 50/50 é um caso comum, não uma exceção escondida.
5. **Dinheiro sem piada.** O humor nunca aparece junto de dívida, cobrança ou erro.

## Accessibility & Inclusion

Nenhum padrão formal foi definido. O projeto já corrigiu contraste, foco de teclado, rótulos para leitores de tela e movimento reduzido; mudanças futuras não podem regredir nesses pontos.
