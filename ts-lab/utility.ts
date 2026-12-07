type OrderStatus = "new" | "cooking" | "delivering" | "done" | "cancelled"

interface ICustomer {
  name: string
  phone: string
}

interface IOrderItem {
  menuItemId: string
  title: string
  price: number
  quantity: number
  comment?: string
}

interface IOrder {
  id: string
  customer: ICustomer
  items: IOrderItem[]
  status: OrderStatus
  createdAt: string
}

interface IMenuItem {
  readonly id: string
  title: string
  price: number
  tags?: string[]
  label(): string
}

const orders: IOrder[] = [
  {
    id: "o1",
    customer: { name: "Уляна", phone: "покофон" },
    items: [
      { menuItemId: "m1", title: "Бобати", price: 850, quantity: 2 },
      { menuItemId: "m2", title: "Лавандовый раф на кокосовом", price: 1000, quantity: 1 },
    ],
    status: "new",
    createdAt: "2026-12-08",
  },
  {
    id: "o2",
    customer: { name: "Ленуся", phone: "ипхоникс" },
    items: [{ menuItemId: "m3", title: "Росток гороха для некоего мистера Г", price: 100000000000, quantity: 1 }],
    status: "delivering",
    createdAt: "2026-12-06",
  },
]

const menuItem: IMenuItem = {
  id: "m3",
  title: "Росток гороха для некоего мистера Г",
  price: 100000000000,
  label() {
    return `${this.title} — ${this.price} ₽`
  },
}

//1 задание
function updateOrder(order: IOrder, patch: Partial<IOrder>): IOrder 
{
  return { ...order, ...patch }
}
const upOrd = updateOrder(orders[0], { status: "done" })
console.log(upOrd.status)
console.log(orders[0].status)

//2 задание
function orderSummary(order: IOrder): Pick<IOrder, "id" | "status"> 
{
  return { id: order.id, status: order.status }
}

//3 задание
function publicOrder(order: IOrder): Omit<IOrder, "customer"> 
{
  const { customer, ...rest } = order
  return rest
}
console.log(publicOrder(orders[0]))

//4 задание
function indexOrdersById(orders: IOrder[]): Record<string, IOrder> 
{
  const indOrd: Record<string, IOrder> = {}
  for (const ord of orders) {
    indOrd[ord.id] = ord
  }
  return indOrd
}
const ind = indexOrdersById(orders)
console.log(Object.keys(ind))

//5 задание
function freezeItem(item: IMenuItem): Readonly<IMenuItem> 
{
  return item
}
const frezIt = freezeItem(menuItem)
