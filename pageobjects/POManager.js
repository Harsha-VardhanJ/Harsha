const { LoginPage } = require('./LoginPage');
const { DashboardPage } = require('./DashboardPage');
const { CartPage } = require('./CartPage');

class POManager {
    constructor(page) {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.cartPage = new CartPage(this.page);
    }

    async getLoginPage() {
        return this.loginPage;
    }

    async getDashboardPage(){
        return this.dashboardPage;
    }

    async getCartPage(){
        return this.cartPage;
    }

}

module.exports = {POManager};