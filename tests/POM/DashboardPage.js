class DashboardPage{

    constructor(page)
    {
        this.page       = page;
        this.products   = page.locator(".card-body");
        this.productsText=page.locator(".card-body b");
        this.cart       = page.locator("[routerlink*='cart']");
        this.orders     = page.locator("button[routerlink*='myorders']");
    }
    
    async searchProductAddCart (productName)
    {

        const product = this.products.filter({ hasText: productName }).first();
        
        await product.waitFor()
        await product.getByRole('button', { name: /add to cart/i }).click();
    }

    async navigateToCart()
    {
        await this.cart.click();
    }
    async navigateToOrders()
{
    await this.orders.click();
}
}
module.exports={DashboardPage}