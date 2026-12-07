type OrderStatus = "new" | "cooking" | "delivering" | "done" | "cancelled"

//1 задание
interface IMenuItem {
readonly id: string 
title: string
price: number 
tags?: string[] 
label(): string
}

const menu: IMenuItem[] = 
[
  {
    id: "m1",
    title: "бобати",
    price: 850,
    label() {
      return `${this.title} — ${this.price}рэ`
    },
  },
  {
    id: "m2",
    title: "Лавандовый раф на кокосовом",
    price: 1000,
    label() {
      return `${this.title} — ${this.price}рэ`
    },
  },
  {
    id: "m3",
    title: "Росток гороха для некоего мистера Г",
    price: 100000000000,
    label() {
      return `${this.title} — ${this.price}рэ`
    },
  },
]

console.log(menu[0].label());
console.log(menu[1].label());
console.log(menu[2].label());

//2 задание
interface IOrderItem 
{
  menuItemId: string
  title: string
  price: number
  quantity: number
  comment?: string
}

function itemTotal(item: IOrderItem): number 
{
  return item.price * item.quantity
}
const bobatea: IOrderItem = 
{
  menuItemId: "m1",
  title: "бобати",
  price: 850,
  quantity: 2,
}
console.log(itemTotal(bobatea))

//3 задание
interface ICustomer 
{
  name: string
  phone: string
}

interface IOrder 
{
  id: string
  customer: ICustomer
  items: IOrderItem[]
  status: OrderStatus
  createdAt: string
}

function orderTotal(order: IOrder): number 
{
  let sum = 0
  for (const item of order.items) {
    sum += item.price * item.quantity
  }
  return sum
}

const order: IOrder = {
  id: "o1",
  customer: { name: "Уляна228", phone: "покофон" },
  items: [
    { menuItemId: "m1", title: "бобати", price: 850, quantity: 2 },
    { menuItemId: "m3", title: "Росток гороха для некоего мистера Г", price: 100000000000, quantity: 1 },
  ],
  status: "кукинг",
  createdAt: "2026-12-08",
}
console.log(orderTotal(order))

//4 задание
const { id, status, customer: { name: customerName } } = order
const { title, comment = "без комментария" } = order.items[0]

console.log(id, status, customerName)
console.log(title, comment) 

//5 задание
function canAfford(wallet: { balance: number }, price: number): boolean 
{
if (wallet.balance >= price) {
    return true
  }
  return false
}

const wallet = { balance: 500, currency: "рэ" }
console.log(canAfford(wallet, 300))