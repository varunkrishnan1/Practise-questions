const accounts = [
  {
    acno: 1000,
    ac_type: "saving",
    balance: 45000,
    transaction: [
      { to: 1001, amount: 5000, msg: "ebill", mode: "gpay" },
      { to: 1002, amount: 2000, msg: "emi", mode: "neft" },
      { to: 1003, amount: 1000, msg: "recharge", mode: "phonePe" },
    ],
  },
  {
    acno: 1001,
    ac_type: "current",
    balance: 30000,
    transaction: [
      { to: 1000, amount: 4000, msg: "rent", mode: "upi" },
      { to: 1004, amount: 3500, msg: "shopping", mode: "net banking" },
    ],
  },
  {
    acno: 1002,
    ac_type: "saving",
    balance: 55000,
    transaction: [
      { to: 1003, amount: 5000, msg: "loan", mode: "rtgs" },
      { to: 1005, amount: 1500, msg: "grocery", mode: "upi" },
    ],
  },
  {
    acno: 1003,
    ac_type: "saving",
    balance: 20000,
    transaction: [
      { to: 1002, amount: 2500, msg: "internet bill", mode: "neft" },
      { to: 1004, amount: 3200, msg: "electricity", mode: "gpay" },
    ],
  },
  {
    acno: 1004,
    ac_type: "current",
    balance: 60000,
    transaction: [
      { to: 1005, amount: 7000, msg: "car loan", mode: "phonePe" },
      { to: 1001, amount: 2200, msg: "fuel", mode: "upi" },
    ],
  },
];

// total number of accounts
console.log(accounts.length)

// print account number whose ac_type is saving
let saving = accounts.filter((value)=>value.ac_type === "saving")
let acc = saving.map((value)=>value.acno)
console.log(acc)

// print the balance of account number 1000
let balance = accounts.filter((value)=>value.acno === 1000)
balance.forEach((value)=>console.log(value.balance))


// print all phonePay transaction
let tras = accounts.map((value)=>value.transaction)
let new_one = tras.flat(Infinity)

let filtered = new_one.filter((value)=>value.mode == "phonePe")
console.log(filtered)


// print all transactions > 3000

let filtered1 = new_one.filter((value)=>value.amount > 3000)
console.log(filtered1)


// print credit transaction of account 1002(CREDITED TO)
let filtered2 = new_one.filter((value)=>value.to == 1002)
console.log(filtered2)
console.log('--------------------------------------------')

// print total credited amount to 1002
let filtered3 = new_one.filter((value)=>value.to == 1002)
let sum_amount = filtered3.reduce((pre,curr)=>pre.amount + curr.amount)
console.log(sum_amount)

// print debit transaction of 1002
let debit = accounts.find((value)=>value.acno)
let deit1 = debit.transaction;
console.log(deit1)


// transaction history of 1002 // history = debit,credit
let filtered4 = new_one.filter((value)=>value.to == 1002)
console.log("credited history" ,filtered4)
console.log('--------------------------------------------')

let debit1 = accounts.find((value)=>value.acno)
let deit2 = debit1.transaction;
console.log("transaction history",deit2)


// current balance of 1002 (balance +credit amount)
let balance_1002 = accounts.filter((value)=>value.acno == 1002)
let account_1002 = balance_1002.map((value)=>value.balance)
let sum_of_all = Number(account_1002)+ Number(sum_amount)
console.log(sum_of_all)


// Account with highest balance

let high = accounts.reduce((pre,curr)=>pre.balance>curr.balance ? pre : curr)
console.log(high)