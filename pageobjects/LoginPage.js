class LoginPage {
    constructor(page) {
        this.page = page;
        this.mail = page.locator('#userEmail');
        this.password = page.locator('#userPassword');
        this.login = page.locator('[value="Login"]');
    }

    async navigateToLogin() {
        await this.page.goto('https://rahulshettyacademy.com/client');
    }

    async validLogin(userMail, userPassword) {
        await this.mail.fill(userMail);
        await this.password.fill(userPassword);
        await this.login.click();
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = {LoginPage};