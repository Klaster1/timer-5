/** An SVG imported `with { loader: 'text' }` is its text. */
declare module '*.svg' {
  const content: string;
  export default content;
}
