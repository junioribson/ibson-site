// Separa a última palavra de um título para destacá-la em outra cor, sem mudar o
// texto: devolve [início, última] e o componente renderiza "{início} <em>{última}</em>".
export function splitLast(s: string): [string, string] {
  const t = s.trim();
  const i = t.lastIndexOf(" ");
  if (i < 0) return ["", t];
  return [t.slice(0, i), t.slice(i + 1)];
}
