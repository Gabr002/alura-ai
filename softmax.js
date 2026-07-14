// Função fictícia que simula a aplicação de softmax em um vetor de valores
function softmax(values) {
    const expValues = values.map(value => Math.exp(value));
    const sumExp = expValues.reduce((total, val) => total + val, 0);
    return expValues.map(val => val / sumExp);
}

// Valores hipotéticos produzidos pelo modelo para três possíveis tokens
const logits = [2.0, 1.0, 0.1];
const probabilities = softmax(logits);

console.log(`Probabilities: ${probabilities}`); // Isso indica que a primeira opção é a mais provável

/* Neste exemplo, o vetor logits representa os valores brutos para cada token e a função softmax converte esses valores em probabilidades. Esse é o mesmo princípio que os LLMs aplicam em larga escala, porém com muitas camadas e um vocabulário bem mais extenso.

Implicações no Desenvolvimento de Software
A compreensão dessa abordagem probabilística é fundamental para que desenvolvedoras e desenvolvedores possam utilizar ferramentas de IA de forma crítica. Ao reconhecer que as sugestões de código geradas não são infalíveis e estão baseadas na probabilidade, profissionais de tecnologia podem melhor avaliar e testar as soluções propostas. Essa visão também destaca a importância da revisão humana no processo, garantindo que as melhores práticas de desenvolvimento sejam mantidas.

Ao dominar esses fundamentos, profissionais conseguem elaborar prompts mais eficazes, identificar possíveis erros e ajustar as gerações de código para que atendam aos requisitos de desempenho, escalabilidade e segurança. Dessa maneira, o uso de LLMs se torna um apoio, potencializando a produtividade sem substituir o pensamento crítico e analítico necessário para construir software de qualidade. */

// Assistindo a aula: 4. Utilizando abstração