import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Shopee Cart!");

// criando os novos itens
const item1 = await createItem("Camisa Slipknot", 29.90, 1);
const item2 = await createItem("Caixa Pokémon TCG", 158.90, 1);

// adicionando itens ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

// (opcional) testar remoção de quantidade
// await cartService.removeItem(myCart, item2);

// exibir carrinho
await cartService.displaycart(myCart);

// calcular total
await cartService.calculateTotal(myCart);