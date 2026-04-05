class BankAccount {
    #balance;

    constructor(initialBalance = 0) {
        this.#balance = initialBalance >= 0 ? initialBalance : 0;
    }

    get balance() {
        return this.#balance;
    }

    set balance(value) {
        if (typeof value !== "number" || value < 0) {
            console.error("Некоректне значення балансу");
            return;
        }

        
        if (Math.abs(value - this.#balance) > 100000) {
            console.warn("Надто різка зміна балансу заборонена");
            return;
        }

        this.#balance = value;
    }

    getBalance() {
        return this.#balance;
    }

    _validateAmount(amount) {
        if (typeof amount !== "number" || amount <= 0) {
            console.error("Некоректна сума");
            return false;
        }
        return true;
    }

    
    deposit(amount) {
        if (!this._validateAmount(amount)) return;

        this.#balance += amount;
    }

    
    withdraw(amount) {
        if (!this._validateAmount(amount)) return;

        if (amount > this.#balance) {
            console.error("Недостатньо коштів на рахунку");
            return;
        }

        this.#balance -= amount;
    }
}


const account1 = new BankAccount(1000);

console.log(account1.getBalance()); 

account1.deposit(500);
console.log(account1.getBalance()); 

account1.withdraw(200);
console.log(account1.getBalance()); 



account1.balance = -100;   
account1.balance = 999999;
account1.balance = 2000;   

console.log(account1.balance); 