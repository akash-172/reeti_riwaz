export function capitalizeFirstLetter(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export function formatPrice(price: number): string {
  if (price) {
    return `₹${price.toLocaleString("en-IN")}`;
  } else {
    return "####";
  }
}
