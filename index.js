const calculateDiscount = (price, discountPercent) => {
    return price * discountPercent / 100;
}

const calculateTax = (priceAfterDiscount, taxPercent) => {
    return priceAfterDiscount * taxPercent / 100;
}

const calculateFinalPrice = (price, discountPercent, taxPercent) => {
    const discountAmount = calculateDiscount(price, discountPercent);
    const priceAfterDiscount = price - discountAmount;
    const taxAmount = calculateTax(priceAfterDiscount, taxPercent);
    return priceAfterDiscount + taxAmount;

}

const createPriceSummary = (price, discountPercent, taxPercent) => {
    return {
        price: `${price}`,
        discount: `${discountPercent}`,
        tax: `${taxPercent}`,
        finalPrice: calculateFinalPrice(price, discountPercent, taxPercent)
    } ;
}

console.log(createPriceSummary(100,20,50))