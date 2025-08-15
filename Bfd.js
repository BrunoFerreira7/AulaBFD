const adaptarIngredientes = (porcoes,pap) => {
    // ingredientes para pudim unitario
        const leite = 1;
        const leiteNinho = 1;
        const ovos = 3;
    // exibir receita
        const receita = `Receita de pudim para servir ${porcoes} alienígenas.`;
        const leites = `Para servir ${porcoes} alienígenas, precisa de ${leite*porcoes} leites.`;
        const servir = `Para servir ${porcoes} alienígenas, precisa de ${ovos*porcoes} ovos.`;
        const ninho = `Para servir ${porcoes} alienígenas, precisa de ${leiteNinho*porcoes} leites ninho.`;
    //trocando "a" e "e" por "s".
    return traduzirParaAlien([receita,leites,servir,ninho,pap]);
}
//traduzir para aliens 
const traduzirParaAlien = (texto) => {
    const receitas = texto;
    receitas.forEach(Element => {
        return console.log(Element.replaceAll(/a|e|A|E/g,"s").toUpperCase());
     });
} 

const imprimirPassoAPasso = () => {
    // mostrando passo a passo
    const Instrucoes = `1.bata bem os ovos no liquidificador.
                   \n2. Acrescente o leite condensado e o leite, e bata novamente. 
                   \n3. Derreta o açúcar na panela até ficar moreno, acrescente a água e deixe engrossar. 
                   \n4. Coloque em uma forma redonda e despeje a massa do pudim por cima. 
                   \n5. Asse em forno médio por 45 minutos, com a assadeira redonda dentro de uma maior com água. 
                   \n6. Espete um garfo para ver se está bem assado. 
                   \n7. Deixe esfriar e desenforme.`
    return adaptarIngredientes(10,Instrucoes);
}
imprimirPassoAPasso()