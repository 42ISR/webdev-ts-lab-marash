type OrderStatus = "new" | "cooking" | "delivering" | "done" | "canceled"

//1 задание
function statusLabel(status: OrderStatus): string 
{
  switch (status) {
    case "new":
        return "Новый😍"
    case "cooking":
        return "Готовится😳"
    case "delivering":
        return "Доставляется😼"
    case "done":
        return "Завершён👻"
    case "canceled":
        return "Отменён💩"
  }
}
console.log(statusLabel("new"))
console.log(statusLabel("cooking"))
console.log(statusLabel("delivering"))
console.log(statusLabel("done"))
console.log(statusLabel("canceled"))

//2 задание
function orderTotal(price: number, quantity: number, deliveryFee: number = 0): number 
{
  return price * quantity + deliveryFee
}
console.log(orderTotal(650, 4))
console.log(orderTotal(650, 4, 300))

//3 задание
function isFinalStatus(status: OrderStatus): boolean 
{
    if (status === "done" || status === "canceled") {
        return true
    }
    else
        return false 
}

//4 задание
function parseQuantity(raw: unknown): number | null 
{
  if (typeof raw === "number" && Number.isInteger(raw) && raw > 0) 
    {
    return raw
    }
  if (typeof raw === "string") 
    {
    const num = Number(raw)
    if (Number.isInteger(num) && num > 0) {
      return num
      }
    }
  return null
}

console.log(parseQuantity("2"))
console.log(parseQuantity(2)) 
console.log(parseQuantity(2.5))
console.log(parseQuantity(-1)) 

//5 задание
type Discount = 0 | 5 | 10 | 15

function applyDiscount(total: number, discount: Discount): number 
{
  return total - total * discount / 100
}

console.log(applyDiscount(500, 0))   
console.log(applyDiscount(500, 10))
console.log(applyDiscount(500, 15))