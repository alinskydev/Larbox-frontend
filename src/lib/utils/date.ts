export function reverseDate(text: string, from: string, to: string): string {
    const [date = '', ...time] = text.split(' ');

    return [date.split(from).reverse().join(to), ...time].join(' ');
}
